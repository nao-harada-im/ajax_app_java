//あとで挿入するHTML（JSの処理の本質でないため、コードど真ん中から切り離す）
  const buildHTML = (XHR) => {
//ControllerでResponseEntityクラスのものをitemの形で受け取る（おかず）
    const item = XHR.response;
//HTMLに入れたいものをここで組み立てる
    const html = `
      <div class="post">
        <div class="post-date">
          投稿日時：${item.createdAt}
        </div>
        <div class="post-content">
          ${item.content}
        </div>
      </div>`;
      return html;
  };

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

    //『XHR』JavaScript⇔サーバーサイド（バックエンド）を繋ぐオブジェクト
    const XHR = new XMLHttpRequest();
    //openメソッド…HTTPメソッド,パスの指定,非同期通信でおけ？
    XHR.open("POST", "/posts", true);
    //JavaScriptでhtml-アプリ-DBとデータをやり取りするときは、出る方も入れる方もJSONの箱に入れるとスムーズですよって話/今回は返送だけ
    XHR.responseType = "json";
    //上記いい感じにまとめた箱にformData(値)を入れて、送信！
    XHR.send(formData);


    //ここまででデータ受け取り完了、DBへ入れたりデータを返したりをコントローラーにて処理


    //以下onloadプロパティ（リクエスト送信成功時処理）をXHR（JS↔controllerオブジェクト）で
    XHR.onload = () => {
    
    //結果が200（処理Ok）じゃない＝エラーが出たときはアラートを返す
      if(XHR.status != 200){
        alert(`Error ${XHR.status}: ${XHR.response.error}`);
        return null;
      };

    //ControllerからのレスポンスをJavaScript用の形にする（お皿の用意）
      const list = document.getElementById("list");
      const formText = document.getElementById("content");

      //冒頭のHTMLを、HTMLの"post"の内部上に差し込む
        list.insertAdjacentHTML("afterend", buildHTML(XHR));

      //value(ﾌｫｰﾑの入力欄）を空にする
        formText.value = "";
    };
    });
};

window.addEventListener('load', post);