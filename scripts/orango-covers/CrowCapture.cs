using UnityEngine;
using UnityEditor;
using UnityEditor.SceneManagement;
using System.IO;
using System.Linq;

public static class CrowCapture {
    static Bounds SizeOf(GameObject obj) {
        var meshes = obj.GetComponentsInChildren<Renderer>();
        var bounds = meshes.First().bounds;
        foreach(var mesh in meshes) bounds.Encapsulate(mesh.bounds);
        return bounds;
    }

    public static void Render() {
        const string path = "Assets/Scenes/CrowCover.unity";
        bool setup = !File.Exists(path);
        var scene = EditorSceneManager.OpenScene(setup ? "Assets/Scenes/AnimationWatchScene.unity" : path);
        var cam = Camera.main;
        var left = GameObject.Find("character (1)");
        var right = GameObject.Find("character");
        var fruit = GameObject.Find("orange");
        if(setup) {
            foreach(var canvas in Object.FindObjectsByType<Canvas>(FindObjectsSortMode.None))
                canvas.enabled=canvas.renderMode==RenderMode.WorldSpace;
            foreach(var obj in new[]{left,right,fruit}) {
                var bounds=SizeOf(obj);
                obj.transform.localScale *= obj==fruit ? .49f : .69f;
                obj.transform.position += Vector3.up*(bounds.min.y-SizeOf(obj).min.y);
            }
            cam.transform.position += cam.transform.forward*3f;
            EditorSceneManager.SaveScene(scene,path);
        }
        foreach(var label in Object.FindObjectsByType<Canvas>(FindObjectsSortMode.None))
            if(label.renderMode==RenderMode.WorldSpace) label.enabled=true;
        var walk = AssetDatabase.LoadAssetAtPath<AnimationClip>("Assets/Art/Animation/Walk.anim");
        var idle = AssetDatabase.LoadAssetAtPath<AnimationClip>("Assets/Art/Animation/Idle.anim");
        var hit = AssetDatabase.LoadAssetAtPath<AnimationClip>("Assets/Art/Animation/Hit.anim");
        var start = left.transform.position;
        var look = left.transform.rotation;
        var rest = right.transform.rotation;

        var ground = SizeOf(fruit).center;
        var meet = ground;
        var dir = Vector3.ProjectOnPlane(meet-start,Vector3.up).normalized;
        var end = meet-dir*SizeOf(left).size.y*.73f;
        end.y=start.y;
        var facing = Quaternion.FromToRotation(Vector3.ProjectOnPlane(SizeOf(left.transform.Find("body/mouse").gameObject).center-SizeOf(left.transform.Find("body").gameObject).center,Vector3.up),dir)*look;
        var reaction = AssetDatabase.LoadAssetAtPath<AnimationClip>("Assets/Art/Animation/Steal.anim");
        var home = right.transform.position;
        float h=SizeOf(left).size.y;
        var across=Vector3.ProjectOnPlane(cam.transform.right,Vector3.up).normalized;
        var away=Vector3.Cross(across,Vector3.up);
        var drift=(-across*1.12f-away*.59f)*h;
        var target=home+drift;
        var strike=(-across+away*.18f).normalized;
        var approach=target-strike*.96f*h;
        approach.y=start.y;
        var corner=end+away*Vector3.Dot(approach-end,away)+across*.72f*h;
        Vector3 Curve(float t) => Vector3.Lerp(Vector3.Lerp(end,corner,t),Vector3.Lerp(corner,approach,t),t);
        Quaternion Face(GameObject obj,Quaternion rot) {
            var nose=SizeOf(obj.transform.Find("body/mouse").gameObject).center;
            var chest=SizeOf(obj.transform.Find("body").gameObject).center;
            return Quaternion.FromToRotation(Vector3.ProjectOnPlane(nose-chest,Vector3.up),Vector3.forward)*rot;
        }
        var a=Face(left,look);
        var b=Face(right,rest);
        var rt = new RenderTexture(1280,720,24);
        var tex = new Texture2D(1280,720,TextureFormat.RGB24,false);
        cam.targetTexture = rt;
        Directory.CreateDirectory("Frames");
        for(int i=0;i<336;i++) {
            float Ease(int a,int b) => Mathf.SmoothStep(0,1,Mathf.InverseLerp(a,b,i));
            var t=Ease(154,245);
            var tangent=Vector3.Lerp(corner-end,approach-corner,t);
            var heading=Quaternion.LookRotation(tangent)*a;
            var attack=Quaternion.LookRotation(strike)*a;
            if(i>=120 && i<=144 || i>=248 && i<=272)
                hit.SampleAnimation(left,(i-(i<200?120:248))/48f);
            else if(i>=10 && i<120 || i>=150 && i<248)
                walk.SampleAnimation(left,(i%32)/48f);
            else idle.SampleAnimation(left,i/48f % idle.length);
            left.transform.position=i<145 ? Vector3.Lerp(start,end,Ease(10,116)) : Curve(t);
            left.transform.rotation=Quaternion.Slerp(Quaternion.Slerp(look,facing,Ease(4,23)),heading,Ease(144,169));
            left.transform.rotation=Quaternion.Slerp(left.transform.rotation,attack,Ease(221,246));
            var stagger=Ease(259,275);
            if(i>=259 && i<=329) reaction.SampleAnimation(right,(i-259)/48f);
            else if(i>=24 && i<93 || i>=163 && i<202) walk.SampleAnimation(right,(i%32)/48f);
            else idle.SampleAnimation(right,(i+23)/48f % idle.length);
            right.transform.position=home+drift*(.66f*Ease(24,93)+.34f*Ease(163,202))
                +strike*h*.54f*stagger+Vector3.up*h*.13f*Mathf.Sin(Mathf.PI*stagger);
            var track=Quaternion.LookRotation(Vector3.ProjectOnPlane(left.transform.position-right.transform.position,Vector3.up))*b;
            right.transform.rotation=Quaternion.Slerp(rest,Quaternion.LookRotation(drift)*b,Ease(10,31));
            right.transform.rotation=Quaternion.Slerp(right.transform.rotation,track,Ease(89,115)-Ease(147,169)+Ease(194,221));
            fruit.SetActive(i<133);
            if(i==0) cam.Render();
            cam.Render();
            RenderTexture.active = rt;
            tex.ReadPixels(new Rect(0,0,1280,720),0,0);
            tex.Apply();
            File.WriteAllBytes($"Frames/{i:D4}.png",tex.EncodeToPNG());
        }
        RenderTexture.active = null;
        cam.targetTexture = null;
        rt.Release();
        EditorSceneManager.OpenScene(path);
    }
}
