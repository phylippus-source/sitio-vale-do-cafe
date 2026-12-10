using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Windows.Forms;

namespace SitioValeDoCafeLauncher
{
    internal static class Program
    {
        private const int StartPort = 8002;
        private const int EndPort = 8016;
        private const string AppMarker = "Vale do Caf";

        [STAThread]
        private static void Main(string[] args)
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);

            bool noBrowser = args != null && Array.Exists(args, a => string.Equals(a, "--no-browser", StringComparison.OrdinalIgnoreCase));

            try
            {
                RunLauncher(noBrowser);
            }
            catch (Exception ex)
            {
                MessageBox.Show(
                    "Erro inesperado ao iniciar o Sítio Vale do Café 3D:\n" + ex.Message,
                    "Sítio Vale do Café 3D",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
            }
        }

        private static void RunLauncher(bool noBrowser)
        {
            string baseDir = AppDomain.CurrentDomain.BaseDirectory.TrimEnd(Path.DirectorySeparatorChar);
            string distIndex = Path.Combine(baseDir, "dist", "index.html");
            if (!File.Exists(distIndex))
            {
                MessageBox.Show(
                    "Arquivo dist\\index.html não encontrado em:\n" + baseDir + "\n\nExecute 'npm run build' antes de abrir o launcher.",
                    "Sítio Vale do Café 3D",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return;
            }

            int runningPort = FindExistingAppPort();
            if (runningPort > 0)
            {
                if (!noBrowser)
                    OpenUrl("http://127.0.0.1:" + runningPort + "/");
                return;
            }

            int freePort = FindFirstFreePort();
            if (freePort <= 0)
            {
                MessageBox.Show(
                    "Nenhuma porta disponível entre " + StartPort + " e " + EndPort + ".",
                    "Sítio Vale do Café 3D",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return;
            }

            Process serverProc = StartPythonServer(baseDir, freePort);
            if (serverProc == null)
            {
                MessageBox.Show(
                    "Python não foi encontrado no PATH ('python' ou 'py -3').\nInstale o Python 3 para iniciar o servidor local.",
                    "Sítio Vale do Café 3D",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return;
            }

            string url = "http://127.0.0.1:" + freePort + "/";
            if (!WaitForServerReady(freePort, url, serverProc, 8000))
            {
                StopProcessSafely(serverProc);
                MessageBox.Show(
                    "O servidor HTTP não respondeu na porta " + freePort + ".",
                    "Sítio Vale do Café 3D",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Error
                );
                return;
            }

            if (!noBrowser)
                OpenUrl(url);

            using (var form = new LauncherForm(url, freePort, serverProc))
            {
                Application.Run(form);
            }
            StopProcessSafely(serverProc);
        }

        private static int FindExistingAppPort()
        {
            for (int port = StartPort; port <= EndPort; port++)
            {
                if (!CanConnectLoopback(port, 120))
                    continue;

                if (ProbeAppMarker("http://127.0.0.1:" + port + "/"))
                    return port;
            }
            return -1;
        }

        private static int FindFirstFreePort()
        {
            for (int port = StartPort; port <= EndPort; port++)
            {
                if (!CanConnectLoopback(port, 80) && CanBindLoopbackPort(port))
                    return port;
            }
            return -1;
        }

        private static bool CanConnectLoopback(int port, int timeoutMs)
        {
            try
            {
                using (var client = new TcpClient())
                {
                    IAsyncResult ar = client.BeginConnect(IPAddress.Loopback, port, null, null);
                    if (!ar.AsyncWaitHandle.WaitOne(timeoutMs, false))
                        return false;
                    client.EndConnect(ar);
                    return client.Connected;
                }
            }
            catch
            {
                return false;
            }
        }

        private static bool CanBindLoopbackPort(int port)
        {
            TcpListener probe = null;
            try
            {
                probe = new TcpListener(IPAddress.Loopback, port);
                probe.Start();
                return true;
            }
            catch
            {
                return false;
            }
            finally
            {
                if (probe != null)
                {
                    try { probe.Stop(); } catch { }
                }
            }
        }

        private static bool ProbeAppMarker(string url)
        {
            try
            {
                var req = (HttpWebRequest)WebRequest.Create(url);
                req.Method = "GET";
                req.Timeout = 1000;
                req.ReadWriteTimeout = 1000;
                using (var resp = (HttpWebResponse)req.GetResponse())
                using (var stream = resp.GetResponseStream())
                {
                    if (resp.StatusCode != HttpStatusCode.OK || stream == null)
                        return false;
                    byte[] buffer = new byte[16384];
                    int total = 0;
                    while (total < buffer.Length)
                    {
                        int n = stream.Read(buffer, total, buffer.Length - total);
                        if (n <= 0)
                            break;
                        total += n;
                    }
                    string head = Encoding.UTF8.GetString(buffer, 0, total);
                    return head.IndexOf(AppMarker, StringComparison.OrdinalIgnoreCase) >= 0;
                }
            }
            catch
            {
                return false;
            }
        }

        private static Process StartPythonServer(string baseDir, int port)
        {
            string args = "-m http.server " + port + " --bind 127.0.0.1 --directory dist";
            Process proc = TryLaunch("python", args, baseDir);
            if (proc != null)
                return proc;

            return TryLaunch("py", "-3 " + args, baseDir);
        }

        private static Process TryLaunch(string fileName, string arguments, string workingDir)
        {
            try
            {
                var psi = new ProcessStartInfo
                {
                    FileName = fileName,
                    Arguments = arguments,
                    WorkingDirectory = workingDir,
                    UseShellExecute = false,
                    CreateNoWindow = true,
                    WindowStyle = ProcessWindowStyle.Hidden
                };
                return Process.Start(psi);
            }
            catch
            {
                return null;
            }
        }

        private static bool WaitForServerReady(int port, string url, Process proc, int timeoutMs)
        {
            var sw = Stopwatch.StartNew();
            while (sw.ElapsedMilliseconds < timeoutMs)
            {
                if (proc.HasExited)
                    return false;
                if (CanConnectLoopback(port, 150) && ProbeAppMarker(url))
                    return true;
                Thread.Sleep(100);
            }
            return false;
        }

        private static void OpenUrl(string url)
        {
            try
            {
                Process.Start(new ProcessStartInfo(url) { UseShellExecute = true });
            }
            catch
            {
                try { Process.Start("explorer.exe", url); } catch { }
            }
        }

        internal static void StopProcessSafely(Process proc)
        {
            if (proc == null)
                return;
            try
            {
                if (!proc.HasExited)
                    proc.Kill();
            }
            catch
            {
            }
        }

        private sealed class LauncherForm : Form
        {
            private readonly string _url;
            private readonly Process _serverProc;

            public LauncherForm(string url, int port, Process serverProc)
            {
                _url = url;
                _serverProc = serverProc;

                Text = "Sítio Vale do Café 3D";
                FormBorderStyle = FormBorderStyle.FixedSingle;
                MaximizeBox = false;
                StartPosition = FormStartPosition.CenterScreen;
                ClientSize = new Size(330, 122);
                BackColor = Color.FromArgb(14, 19, 25);
                ForeColor = Color.FromArgb(238, 242, 246);

                try
                {
                    Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
                }
                catch
                {
                }

                var lblTitle = new Label
                {
                    Text = "Servidor local ativo na porta " + port,
                    Font = new Font("Segoe UI", 10f, FontStyle.Bold),
                    ForeColor = Color.FromArgb(242, 201, 138),
                    Location = new Point(16, 14),
                    AutoSize = true
                };

                var lblUrl = new Label
                {
                    Text = url + "  (feche esta janela para encerrar)",
                    Font = new Font("Segoe UI", 8.5f, FontStyle.Regular),
                    ForeColor = Color.FromArgb(170, 182, 194),
                    Location = new Point(16, 38),
                    AutoSize = true
                };

                var btnOpen = new Button
                {
                    Text = "Abrir Nova Aba",
                    Size = new Size(140, 32),
                    Location = new Point(16, 72),
                    FlatStyle = FlatStyle.Flat,
                    BackColor = Color.FromArgb(22, 163, 74),
                    ForeColor = Color.White,
                    Cursor = Cursors.Hand
                };
                btnOpen.FlatAppearance.BorderSize = 0;
                btnOpen.Click += (s, e) => OpenUrl(_url);

                var btnClose = new Button
                {
                    Text = "Encerrar Servidor",
                    Size = new Size(140, 32),
                    Location = new Point(174, 72),
                    FlatStyle = FlatStyle.Flat,
                    BackColor = Color.FromArgb(38, 47, 58),
                    ForeColor = Color.FromArgb(230, 235, 240),
                    Cursor = Cursors.Hand
                };
                btnClose.FlatAppearance.BorderColor = Color.FromArgb(80, 92, 108);
                btnClose.Click += (s, e) => Close();

                Controls.Add(lblTitle);
                Controls.Add(lblUrl);
                Controls.Add(btnOpen);
                Controls.Add(btnClose);

                FormClosed += (s, e) => StopProcessSafely(_serverProc);
            }
        }
    }
}
