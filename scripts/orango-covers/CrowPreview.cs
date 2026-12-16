using UnityEditor;
using System.IO;
using UnityEngine;

public static class CrowPreview {
    [MenuItem("Tools/Render Crow Preview")]
    static void Run() {
        if (EditorApplication.isCompiling || EditorApplication.isUpdating) {
            EditorApplication.delayCall += Run;
            return;
        }
        if (!UnityEditor.SceneManagement.EditorSceneManager.SaveCurrentModifiedScenesIfUserWantsTo()) return;
        var root=Directory.GetParent(Application.dataPath).FullName;
        try {
            CrowCapture.Render();
            var settings=new System.Diagnostics.ProcessStartInfo("/opt/homebrew/bin/ffmpeg", "-y -loglevel error -framerate 48 -i Frames/%04d.png -frames:v 336 -c:v libx264 -crf 16 -pix_fmt yuv420p -movflags +faststart CrowPreview.mp4");
            settings.WorkingDirectory=root;
            settings.UseShellExecute=false;
            using(var p=System.Diagnostics.Process.Start(settings)) {
                p.WaitForExit();
                if(p.ExitCode!=0) throw new System.Exception("Encoding failed");
            }
            EditorUtility.OpenWithDefaultApp(Path.Combine(root,"CrowPreview.mp4"));
        } catch(System.Exception ex) {
            File.WriteAllText(Path.Combine(root,"CaptureError.txt"),ex.ToString());
            Debug.LogException(ex);
        }
    }
}
