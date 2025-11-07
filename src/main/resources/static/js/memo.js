function post (){
  //htmlの"submit"の存在を認知
  const submit = document.getElementById("submit");

  //↑で認識したsubmitがクリックされたらsubmitと同じ場所にあるformの受け取り準備！
  submit.addEventListener("click", (e) => {

    //重複対策　e…「イベント発生した」オブジェクト
    //これがないと、普通にPostFormで受け取ったものも処理してしまう
    e.preventDefault();
    
    //form に　htmlの【"form"の要素（contentやcreatedAt、値など）】を受け取る
    const form = document.getElementById("form");
    //htmlの【formの値（↑の"form"からそこだけ引っこ抜いた）】をformDataに格納する
    const formData = new FormData(form);

    //『XHR』JavaScriptからサーバーサイドにリクエストを送信するオブジェクト
    const XHR = new XMLHttpRequest();
    //openメソッド…HTTPメソッド,パスの指定,非同期通信でおけ？
    XHR.open("POST", "/posts", true);
    //JavaScriptでhtml-アプリ-DBとデータをやり取りするときは、出る方も入れる方もJSONの箱に入れるとスムーズですよって話/今回は返送だけ
    XHR.responseType = "json";
    
    //上記いい感じにまとめた箱にformData(値)を入れて、送信！
    XHR.send(formData);
  });
};

window.addEventListener('load', post);