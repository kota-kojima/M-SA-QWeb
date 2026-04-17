/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/pulpo/assets/scripts/accordion.js":
/*!***********************************************!*\
  !*** ./src/pulpo/assets/scripts/accordion.js ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.js");
/**
 * アコーディオン
 */

const SPEED = 200;


/** ========================
 * アコーディオン
 * ========================== */
// function fnc_accordionBtn() {
//   // .js-accordion_btnを取得
//   const $accordionBtns = $(".js-accordion_btn");
//   $accordionBtns.each(function () {
//     // .js-accordion_btnの親要素を取得
//     const $accordion = $(this).parent();
//     // .js-accordion_btnの次の要素を取得
//     const $next = $accordion.next();
//     // .js-accordion_btnの次の要素を非表示にする
//     $next.hide();

//     // .js-accordion_btnをクリックしたら
//     $(this).on("click", function (e) {
//       e.preventDefault();
//       // 親要素を取得
//       const $parent = $(this).parent();
//       // 親要素にis-openedクラスを付与
//       $parent.toggleClass("is-opened");
//       // 次の要素をスライドトグル
//       $next.slideToggle(SPEED);
//     });
//   });
// }

function fnc_accordionBtn() {
  // .js-accordion_dl > dt, .js-accordion_btnの直後のddを非表示
  $(".js-accordion_dl > dt, .js-accordion_btn").next().hide();
  $(".js-accordion_dl > dt, .js-accordion_btn").on("click", function (e) {
    e.preventDefault();
    $(this).toggleClass("is-opened");
    $(this).next().slideToggle(SPEED);
  });

  $(".js-more").on("click", function (e) {
    e.preventDefault();
    // 直前の.js-more_boxの子要素.js-more_box_item.hiddenの一番前を取得
    const $item = $(this)
      .prev(".js-more_box")
      .children(".hidden.js-more_box_item");

    $item.eq(0).slideToggle(SPEED, function (e) {
      $(this).removeClass("hidden");
    });
    if ($item.length == 1) {
      $(this).fadeOut();
    }
  });
}


/** ========================
 * 実行
 * ========================== */
window.addEventListener(
  "DOMContentLoaded",
  () => {
    fnc_accordionBtn();
  },
  false
);


/***/ }),

/***/ "./src/pulpo/assets/scripts/bodyScrollFixed.js":
/*!*****************************************************!*\
  !*** ./src/pulpo/assets/scripts/bodyScrollFixed.js ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   bodyScrollFixed: () => (/* binding */ bodyScrollFixed)
/* harmony export */ });
/**
 * モーダル、ナビの出現時に背景のスクロール固定
 */

const bodyScrollFixed = isFixed => {
    //スクロール固定用ベースstyle
    const styles = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        boxSizing: 'border-box',
        paddingRight: 0
    };
    const body = document.body;
    const html = document.documentElement;

    //スクロール固定
    if (isFixed) {
        //style設定
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
        styles.top = (scrollY * -1) + 'px';
        styles.paddingRight = (window.innerWidth - document.body.clientWidth) + 'px';
        Object.keys(styles).forEach(key => {
            body.style[key] = styles[key];
        });

        html.classList.add('is-fixed');

    } else {
        //スクロール固定解除

        //スクロール位置取得
        const scrollY = parseInt(body.style.top || '0');

        //style解除
        Object.keys(styles).forEach(key => {
            body.style[key] = '';
        });
        setTimeout(() => {
             html.classList.remove("is-fixed");
        }, 300);


        //スクロール位置設定
        window.scrollTo(0, scrollY * -1);
    }
}


/***/ }),

/***/ "./src/pulpo/assets/scripts/entry.js":
/*!*******************************************!*\
  !*** ./src/pulpo/assets/scripts/entry.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.js");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
//[CSS読み込み]=============================
// import scss from '~/assets/scss/main.scss'
//=========================================

//jQueryを使用する場合は必須


// 覆いかぶさるメニュー
__webpack_require__(/*! ./flopoverMenu */ "./src/pulpo/assets/scripts/flopoverMenu.js")

//アニメーション
__webpack_require__(/*! ./gsap */ "./src/pulpo/assets/scripts/gsap.js")

// モーダル
__webpack_require__(/*! ./modal */ "./src/pulpo/assets/scripts/modal.js");

// アコーディオン
__webpack_require__(/*! ./accordion */ "./src/pulpo/assets/scripts/accordion.js");

// スムーススクロール
__webpack_require__(/*! ./smoothScroll */ "./src/pulpo/assets/scripts/smoothScroll.js");

// フォーム
__webpack_require__(/*! ./form */ "./src/pulpo/assets/scripts/form.js");

// swiper
__webpack_require__(/*! ./swiper */ "./src/pulpo/assets/scripts/swiper.js");

// tab
__webpack_require__(/*! ./tab */ "./src/pulpo/assets/scripts/tab.js");


/***/ }),

/***/ "./src/pulpo/assets/scripts/flopoverMenu.js":
/*!**************************************************!*\
  !*** ./src/pulpo/assets/scripts/flopoverMenu.js ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _mediaQuery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./mediaQuery */ "./src/pulpo/assets/scripts/mediaQuery.js");
/**
 * 覆いかぶさるメニュー
 */


/** ========================
 * メニュー共通設定
 * ========================== */

const BODY = document.querySelector("body");
const MENU_TOGGLE_TRIGGER = document.getElementById("flopoverMenu_btn");
const MENU = document.getElementById('flopoverMenu');
const MENU_LINKS = MENU.querySelectorAll("a");
const TEXT = MENU_TOGGLE_TRIGGER.querySelector(".l_header_menu-btn_txt");
const OPEN_CLASS = "is-menu-opened";
const CLOSE_CLASS = "is-menu-closing";
const SPEED = 500;

//閉じる
function _menuClose() {
  BODY.classList.add(CLOSE_CLASS);
  BODY.classList.remove(OPEN_CLASS);
  // テキストを戻す
  TEXT.textContent = "MENU";

  //スクロール復活
  BODY.style.overflow = "";

  //アニメーション用のクラスを削除
  setTimeout(function () {
    BODY.classList.remove(CLOSE_CLASS);
  }, SPEED);
}

//ボタンクリックでメニュー開く
function _menuOpen() {
  if (!BODY) return;
  BODY.style.overflow = 'hidden'
  BODY.classList.add(OPEN_CLASS)
  // テキストを変更
  TEXT.textContent = "CLOSE";
}

//ボタンクリック
function _menuClick() {
  const MENU_TOGGLE_TRIGGER = document.getElementById("flopoverMenu_btn");
  if (!MENU_TOGGLE_TRIGGER) return;
  // メニューを開くボタンをクリックしたときの処理
  MENU_TOGGLE_TRIGGER.addEventListener('click', function (e) {
    e.preventDefault()
    if (BODY.classList.contains(OPEN_CLASS)) {
      // メニューを閉じる
      _menuClose()
    } else {
      // メニューを開く
      _menuOpen()
    }
  })
}

//メニュー内リンククリック
function _menuLinkClick() {
  if (!MENU_LINKS) return;
  // メニュー内のリンクをクリックしたときの処理
  MENU_LINKS.forEach(link => {
    link.addEventListener('click', function () {
      // メニューを閉じる
      _menuClose();
    });
  });
}

/** ========================
 * ボタン押下時にメニュー出現
 * ========================== */
function fnc_flopoverMenuCtrl() {
  if (!_mediaQuery__WEBPACK_IMPORTED_MODULE_0__["default"].isMq('lg')) {
    // メニュークリック
    _menuClick()
    // メニューを閉じる
    _menuLinkClick()
  } else {
    if(BODY.classList.contains(OPEN_CLASS)) {
      // メニューが開いている場合は閉じる
      _menuClose()
    }
    // メニューを開くボタンのイベントをオフ
    MENU_TOGGLE_TRIGGER.removeEventListener('click', _menuClick);
    // メニュー内リンクのイベントをオフ
    MENU_LINKS.forEach(link => {
      link.removeEventListener('click', _menuLinkClick);
    });
  }
}
_mediaQuery__WEBPACK_IMPORTED_MODULE_0__["default"].matchMedia('lg').addListener(fnc_flopoverMenuCtrl) // リサイズ時実行

/** ========================
 * 実行
 * ========================== */
window.addEventListener(
  'load',
  () => {
    fnc_flopoverMenuCtrl()
  },
  false
)


/***/ }),

/***/ "./src/pulpo/assets/scripts/form.js":
/*!******************************************!*\
  !*** ./src/pulpo/assets/scripts/form.js ***!
  \******************************************/
/***/ (() => {

function inputFileChange() {
  // .c_form-textのtypeがfileを持つinput要素を全て取得
  const inputs = document.querySelectorAll('.c_form-file[type="file"]');
  // inputsが存在しない場合は処理を終了
  if (inputs.length === 0) {
    return;
  }
  // アロー関数でinputs全てに下記の処理を行う
  inputs.forEach((input) => {
    // 入力した際class'-input'を付与するchangeイベントを発火
    input.addEventListener('change', function () {
      // inputの値を取得
      const value = this.value;
      // inputの値が空でない場合はclass'-input'を付与
      if (value) {
        input.classList.add('-input');
        _insertDeleteBtn(input);
        // _insertFileName(value, input);
      } else {
        input.classList.remove('-input');
      }
    });
  });
};

function _insertDeleteBtn(input) {
  // inputの兄弟要素をspanで作成
  const btn = document.createElement('span');
  // btnにclassを付与
  btn.classList.add('c_form-delete');
  input.parentNode.insertBefore(btn, input.nextSibling);
  // btnをクリックするとvalueを空にする
  btn.addEventListener('click', function () {
    input.value = '';
    input.classList.remove('-input');
    // _removeFileName(input);
    // btnを削除
    btn.remove();
  });
}

function _insertFileName(value,input) {
  // inputの兄弟要素をspanで作成
  const filename = document.createElement("span");
  // btnにclassを付与
  filename.classList.add("c_form-filename");
  // // btnのテキストを設定
  // filename.textContent = value.split("\\").pop(); // ファイル名のみを表示
  // inputの次の兄弟要素にbtnを挿入
  input.parentNode.insertBefore(filename, input.nextSibling);
}

function _removeFileName(input) {
  // inputの兄弟要素の.c_form-filenameを取得
  const filename = input.nextElementSibling;
  // filenameが存在する場合は削除
  if (filename && filename.classList.contains("c_form-filename")) {
    filename.remove();
  }
}


// inputFileChange関数を実行
window.addEventListener('load', function () {
  inputFileChange();
}
, false);


/***/ }),

/***/ "./src/pulpo/assets/scripts/gsap.js":
/*!******************************************!*\
  !*** ./src/pulpo/assets/scripts/gsap.js ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var gsap__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! gsap */ "./node_modules/gsap/index.js");
/* harmony import */ var gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! gsap/ScrollTrigger */ "./node_modules/gsap/ScrollTrigger.js");
/* harmony import */ var gsap_Observer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! gsap/Observer */ "./node_modules/gsap/Observer.js");
/* harmony import */ var gsap_CustomEase__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! gsap/CustomEase */ "./node_modules/gsap/CustomEase.js");
/* harmony import */ var gsap_CustomBounce__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! gsap/CustomBounce */ "./node_modules/gsap/CustomBounce.js");
/* harmony import */ var _mediaQuery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./mediaQuery */ "./src/pulpo/assets/scripts/mediaQuery.js");
/* harmony import */ var imagesloaded__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! imagesloaded */ "./node_modules/imagesloaded/imagesloaded.js");
/* harmony import */ var imagesloaded__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(imagesloaded__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.js");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/**
 * gsap
 */

// プラグイン読み込み








gsap__WEBPACK_IMPORTED_MODULE_3__["default"].registerPlugin(gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_4__["default"], gsap_Observer__WEBPACK_IMPORTED_MODULE_5__["default"], gsap_CustomEase__WEBPACK_IMPORTED_MODULE_6__["default"], gsap_CustomBounce__WEBPACK_IMPORTED_MODULE_7__["default"]);


function animation() {
  const container = document.getElementById("top-content");

  // 画像のプリロード
  const preloadImages = () => {
    return new Promise((resolve, reject) => {
      imagesloaded__WEBPACK_IMPORTED_MODULE_1___default()(
        container.querySelectorAll("img"),
        { background: true },
        resolve
      );
      // 最低1秒はローディングを表示
      setTimeout(() => {
        resolve();
      }, 1000);
    });
  };
  // mvの画像クローンを追加
  const mvWrapper = document.getElementById("mv-bg-wrapper");
  _addMvImgClones(mvWrapper);

  const worksBg = document.getElementById("works-bg");
  _addMvImgClones(worksBg);

  preloadImages().then(() => {
    // 画像読み込みが終わったらアニメーション開始

    _removeLoading();

    _mvImgsBounceIn();

    _topMvScrollFadeOut();
  });
}

function _mvImgsBounceIn(){
  const animFirst = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-anim-mv-opening-first");
  const tl = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].timeline();

   verticalLoop(".js-loop", {
     repeat: -1,
     speed: 0.5,
   });

   tl.to(
      animFirst,
      {
        stagger: {
          each: 0.15,
          onComplete: function () {
            gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(this.targets()[0].children, {
              // クラス'is-move'を付与
              className: "-move",
            });
          },
        },
      },
      .6
    );
}
function _workImgsBounceIn() {
  const anims = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-anim-work-opening");
  if (anims.length === 0) return;
  const tl = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].timeline();

  // staggerでクラス'-move'を順番に付与
  tl.to(anims, {
    stagger: {
      each: 0.3,
      onComplete: function () {
        gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(this.targets()[0].children, {
          // クラス'is-move'を付与
          className: "-move",
        });
      },
    },
  })
    .to(
      anims,
      {
        // 完了後に_worksImgsSlideToTopを実行
        // onComplete: _worksImgsSlideToTop,
      },
      0.5
    );
}

function openingAnimation() {
  // .js-opening-animを全て取得
  const openingAnims = document.querySelectorAll(".js-opening-anim");
  if (openingAnims.length === 0) return;




  // 画像のプリロード
  const preloadImages = () => {
    return new Promise((resolve, reject) => {
      imagesloaded__WEBPACK_IMPORTED_MODULE_1___default()(
        document.querySelectorAll("img"),
        { background: true },
        resolve
      );
    });
  };
  preloadImages().then(() => {
    _removeLoading();
    // アニメーション開始
    const anims = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-opening-anim");



    //Create a custom bounce ease:
    // CustomBounce.create("myBounce", {
    //   strength: 0.7,
    //   squash: 1,
    //   squashID: "myBounce-squash",
    // });

    // staggerでクラス'-move'を順番に付与
    gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(anims, {
      // y: 0,
      // scale: 1,
      duration: 0.5,
      ease: "bounce.in",
      stagger: {
        each: 0.15,
        onComplete: function () {
          gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(this.targets()[0].children, {
            // クラス'is-move'を付与
            className: "-move",
          });
        },
      },
    });
  });
}

function _removeLoading(){
  // 画像読み込みが終わったら#loadingを非表示
  const loading = document.getElementById("loading");
  if (loading) {
    console.log(loading);
    gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(loading, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        loading.style.display = "none";
      },
    });
  }
}


function _topMvScrollFadeOut() {
  const section = document.querySelector(".p_top_mv");
  if (!section) return;
  const tlsec = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "bottom bottom",

      onEnter: () => {
        section.classList.add("is-scrolled");
      },
      onLeaveBack: () => {
        section.classList.remove("is-scrolled");
      },
    }
  });
}



function fnc_scrollInWorks() {
  const section = document.querySelector(".p_top_works");
  if (!section) return;

  let flg = false;

  const tlsec = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      // markers: true,

      onEnter: () => {
        // 3秒後に下記の処理を実行

        setTimeout(() => {

        section.classList.add("is-scrolled");
        section.style.pointerEvents = "auto";

        const targets = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-anim-works");
        targets.forEach((el) => {
          if (!el) return;

          if (el.classList.contains("js-lettersfadeInUp")) {
            //elの中のspanを全て取得
            const spans = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(el.querySelectorAll(".letter"));
            _lettersSlideInUp(spans);

            if (flg) return;
            _workImgsBounceIn();
          } else {
            gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(el, {
              delay: () => 1 * el.dataset.delay,
              onComplete: () => {
                el.classList.add("-move");
              },
            });
          }

        });

        flg = true;

      }, 300);
      },
      onLeaveBack: () => {
        section.classList.remove("is-scrolled");
        section.style.pointerEvents = "none";

        const targets = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-anim-works");
        targets.forEach((el) => {
          if (!el) return;
          el.classList.remove("-move");
          if (el.classList.contains("js-lettersfadeInUp")) {
            //elの中のspanを全て取得
            const spans = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(el.querySelectorAll(".letter"));
            // spansのインラインスタイルを削除
            gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(spans, { clearProps: "all" });
            gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(spans, { y: "200%" });
          }
        });
      },
    }
  });

}

function fnc_fadeInAddClass() {
  let elements = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-anim-addClass");
  if (elements.length === 0) return;
  elements.forEach((el) => {
    const delay = el.dataset.delay ? el.dataset.delay : 0;
    const duration = el.dataset.duration ? el.dataset.duration : 0.8;
    const delayTime = 0;
    gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(el, {
      duration: duration,
      delay: delayTime + delay,
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => {
          el.classList.add("is-active");
        },
      },
    });
  });
}



function fnc_topHorizontalScroll() {

  if (_mediaQuery__WEBPACK_IMPORTED_MODULE_0__["default"].matchMedia("pc").matches) {
    const nextSec = document.querySelector(".p_top_topics");
    const horizontalWrapper = document.getElementById("horizontal-wrapper");
    const horizontalContainer = document.getElementById("horizontal-container");
    // horizontalContainerがなければ終了
    if (!horizontalContainer) return;
    const horizontalContainerWidth = horizontalContainer.offsetWidth;
    const windowWidth = window.innerWidth;

    gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(horizontalContainer, { x: 0 });
    // secのマージンtopを設定
    nextSec.style.marginTop = `calc(${horizontalContainerWidth * 2}px + 5vw)`;

    let tl = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].timeline({
      scrollTrigger: {
        trigger: horizontalWrapper,
        // horizontal: true,
        pin: true,
        pinSpacing: false,
        // ease: "none",
        // anticipatePin: 1,
        start: "center center",
        end: () => `+=${horizontalContainerWidth * 2}`,
        // markers: true,
        scrub: 1,
      },
    });

    tl.to(horizontalContainer, {
      x: 0,
      duration: 0,
      ease: "none",
    })
      .to(horizontalContainer, {
        x: -horizontalContainerWidth + windowWidth,
        duration: 1,
        ease: "none",
      })
      .to(horizontalContainer, {
        x: -horizontalContainerWidth + windowWidth,
        duration: 0.2,
        ease: "none",
      });

    const elements = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-anim-horizontal-move");

    elements.forEach((el) => {
      const delayTime = el.dataset.delay ? el.dataset.delay : 0;
      gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(el, {
        scrollTrigger: {
          trigger: el,
          containerAnimation: tl,
          start: "left 90%",
          delay: delayTime,
          onEnter: () => {
            el.classList.add("-move");
          },
        },
      });
    });
  } else {
       const elements = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-anim-horizontal-move");
    // spの時の処理
      // 通常のスクロールアニメーション
      elements.forEach((el) => {
        const delayTime = el.dataset.delay ? el.dataset.delay : 0;
        gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
            onEnter: () => {
              el.classList.add("-move");
            },
          },
        });
      });

  }

  // let w = window.innerWidth;
  // const resizeEvent = () => {
  //   if (w === window.innerWidth) return;
  //   w = window.innerWidth;
  //  location.reload();
  // };
  // // リサイズイベントを登録

  // window.addEventListener("resize", resizeEvent);

};





// function fnc_headerScroll() {
//   const BODY = document.querySelector('body')
//   ScrollTrigger.create({
//     start: "top -1",
//     toggleClass: {
//       className: "is-scrolled",
//       targets: BODY
//     },
//   });
// }

function fnc_addClassToSide(){
  // .l_side を取得
  const SIDE = document.querySelector('.l_side')
  const BODY = document.querySelector('body')
  // sideがなければ終了
  if (!SIDE) return
  gsap_ScrollTrigger__WEBPACK_IMPORTED_MODULE_4__["default"].create({
    trigger: BODY,
    start: () => 'top -=' + (window.innerHeight * 0.5),
    toggleClass: {
      className: "is-scrolled",
      targets: SIDE
    },
  });
}



function fnc_reflesh() {
    const MATCH_MEDIA = _mediaQuery__WEBPACK_IMPORTED_MODULE_0__["default"].matchMedia("pc");
    MATCH_MEDIA.addListener(reflesh);
}

function reflesh(){
  // ブラウザを更新する
  location.reload();
}




function fnc_scrollAnimation() {
  const elements = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(
    ".js-anim-fadeInUp,.js-anim-fadeInUp2,.js-anim-stroke"
  );

  elements.forEach((el) => {
    const delayTime = el.dataset.delay ? el.dataset.delay : 0
    gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 75%',
        delay: delayTime,
        onEnter: () => {
          el.classList.add('-moved')
        }
      }
    })
  })
}


function fnc_slideInCircle() {
  const circles = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".p_service_list_circle");
  // circlesがなければ終了
  if (circles.length === 0) return;
  // スクロールするときにcirclesを一つずつ処理
  circles.forEach((circle) => {
    gsap__WEBPACK_IMPORTED_MODULE_3__["default"].from(circle, {
      scrollTrigger: {
        trigger: circle,
        start: 'top 75%',
        onEnter: () => {
          circle.classList.add('-moved')
        }
      }
    })
  });
}

function loopTicker() {
  const ticker = document.getElementById("loop-ticker");
  // tickerがなければ終了
  if (!ticker) return;

  // tickerを複製してtickerのnextに追加
  const clone = ticker.cloneNode(true);
  // cloneのidを削除
  clone.removeAttribute("id");
  ticker.insertAdjacentElement("afterend", clone);

  // tickers(tickerとclone)を取得
  const tickers = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-loop-ticker");

  tickers.forEach((ticker) => {
    horizontalLoop(ticker, {
      repeat: -1,
      speed: 0.5,
    });
  });
}

function _addMvImgClones(elm) {
  // elmがなければ終了
  if (!elm) return;

  // elmの子要素.js-loopを取得
  const loop = elm.querySelector(".js-loop");
  if (!loop) return;

  // loopを複製してloopのnextに追加
  const clone = loop.cloneNode(true);
  // cloneのidを削除
  clone.removeAttribute("id");

  // 2回追加する
  loop.insertAdjacentElement("afterend", clone);
  loop.insertAdjacentElement("afterend", clone.cloneNode(true));

}



function horizontalLoop(items, config) {
  items = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(items);
  config = config || {};
  let tl = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].timeline({
      repeat: config.repeat,
      paused: config.paused,
      defaults: { ease: "none" },
      onReverseComplete: () => tl.totalTime(tl.rawTime() + tl.duration() * 100),
    }),
    length = items.length,
    startX = items[0].offsetLeft,
    times = [],
    widths = [],
    xPercents = [],
    curIndex = 0,
    pixelsPerSecond = (config.speed || 1) * 100,
    snap = config.snap === false ? (v) => v : gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.snap(config.snap || 1), // some browsers shift by a pixel to accommodate flex layouts, so for example if width is 20% the first element's width might be 242px, and the next 243px, alternating back and forth. So we snap to 5 percentage points to make things look more natural
    totalWidth,
    curX,
    distanceToStart,
    distanceToLoop,
    item,
    i;
  gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(items, {
    // convert "x" to "xPercent" to make things responsive, and populate the widths/xPercents Arrays to make lookups faster.
    xPercent: (i, el) => {
      let w = (widths[i] = parseFloat(gsap__WEBPACK_IMPORTED_MODULE_3__["default"].getProperty(el, "width", "px")));
      xPercents[i] = snap(
        (parseFloat(gsap__WEBPACK_IMPORTED_MODULE_3__["default"].getProperty(el, "x", "px")) / w) * 100 +
          gsap__WEBPACK_IMPORTED_MODULE_3__["default"].getProperty(el, "xPercent")
      );
      return xPercents[i];
    },
  });
  gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(items, { x: 0 });
  totalWidth =
    items[length - 1].offsetLeft +
    (xPercents[length - 1] / 100) * widths[length - 1] -
    startX +
    items[length - 1].offsetWidth *
      gsap__WEBPACK_IMPORTED_MODULE_3__["default"].getProperty(items[length - 1], "scaleX") +
    (parseFloat(config.paddingRight) || 0);
  for (i = 0; i < length; i++) {
    item = items[i];
    curX = (xPercents[i] / 100) * widths[i];
    distanceToStart = item.offsetLeft + curX - startX;
    distanceToLoop =
      distanceToStart + widths[i] * gsap__WEBPACK_IMPORTED_MODULE_3__["default"].getProperty(item, "scaleX");
    tl.to(
      item,
      {
        xPercent: snap(((curX - distanceToLoop) / widths[i]) * 100),
        duration: distanceToLoop / pixelsPerSecond,
      },
      0
    )
      .fromTo(
        item,
        {
          xPercent: snap(
            ((curX - distanceToLoop + totalWidth) / widths[i]) * 100
          ),
        },
        {
          xPercent: xPercents[i],
          duration:
            (curX - distanceToLoop + totalWidth - curX) / pixelsPerSecond,
          immediateRender: false,
        },
        distanceToLoop / pixelsPerSecond
      )
      .add("label" + i, distanceToStart / pixelsPerSecond);
    times[i] = distanceToStart / pixelsPerSecond;
  }

  return tl;
}

function verticalLoop(items, config){
  // verticalLoopはhorizontalLoopを縦方向にしたもの
  items = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(items);
  config = config || {};
  let tl = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].timeline({
      repeat: config.repeat,
      paused: config.paused,
      defaults: { ease: "none" },
      onReverseComplete: () => tl.totalTime(tl.rawTime() + tl.duration() * 100),
    }),
    length = items.length,
    startY = items[0].offsetTop,
    times = [],
    heights = [],
    yPercents = [],
    pixelsPerSecond = (config.speed || 1) * 100,
    snap = config.snap === false ? (v) => v : gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.snap(config.snap || 1),
    totalHeight,
    curY,
    distanceToStart,
    distanceToLoop,
    item,
    i;

  gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(items, {
    yPercent: (i, el) => {
      let h = (heights[i] = parseFloat(gsap__WEBPACK_IMPORTED_MODULE_3__["default"].getProperty(el, "height", "px")));
      yPercents[i] = snap(
        (parseFloat(gsap__WEBPACK_IMPORTED_MODULE_3__["default"].getProperty(el, "y", "px")) / h) * 100 +
          gsap__WEBPACK_IMPORTED_MODULE_3__["default"].getProperty(el, "yPercent")
      );
      return yPercents[i];
    },
  });
  console.log(yPercents, heights);
  gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(items, { y: 0 });
  totalHeight =
    items[length - 1].offsetTop +
    (yPercents[length - 1] / 100) * heights[length - 1] -
    startY +
    items[length - 1].offsetHeight *
      gsap__WEBPACK_IMPORTED_MODULE_3__["default"].getProperty(items[length - 1], "scaleY") +
    (parseFloat(config.paddingRight) || 0);
  for (i = 0; i < length; i++) {
    item = items[i];
    curY = (yPercents[i] / 100) * heights[i];
    distanceToStart = item.offsetTop + curY - startY;
    distanceToLoop =
      distanceToStart + heights[i] * gsap__WEBPACK_IMPORTED_MODULE_3__["default"].getProperty(item, "scaleY");
    tl.to(
      item,
      {
        yPercent: snap(((curY - distanceToLoop) / heights[i]) * 100),
        duration: distanceToLoop / pixelsPerSecond,
      },
      0
    )
      .fromTo(
        item,
        {
          yPercent: snap(
            ((curY - distanceToLoop + totalHeight) / heights[i]) * 100
          ),
        },
        {
          yPercent: yPercents[i],
          duration:
            (curY - distanceToLoop + totalHeight - curY) / pixelsPerSecond,
          immediateRender: false,
        },
        distanceToLoop / pixelsPerSecond
      )
      .add("label" + i, distanceToStart / pixelsPerSecond);
    times[i] = distanceToStart / pixelsPerSecond;
  }

  return tl;
}

function setLettersFadeInUp() {
  let elements2 = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-anim-fadeInUp");

  elements2.forEach((el) => {
    const delayTime = el.dataset.delay ? el.dataset.delay : 0;
    gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 75%",
        delay: delayTime,
        onEnter: () => {
          el.classList.add("-move");
        },
      },
    });
  });

  const targets = document.querySelectorAll(".js-lettersfadeInUp");
  targets.forEach((word) => {
    const text = word.textContent;
    let letters = text.split("");
    if (letters.includes("®")) {
      const i = letters.indexOf("®");
      letters.splice(i - 1, 1, letters[i - 1] + "<sup>®</sup>");
      letters.splice(i, 1);
    }

    let newText = "";
    // letterが&nbsp;なら<span class='letter'>&nbsp;</span>に変換
    letters.forEach((letter) => {

      const span = document.createElement("span");
      span.classList.add("letter");

      if (letter === " ") {
        letter = "&nbsp;";
        span.style.minWidth = "0.15em";
      }
      span.innerHTML = letter;
      newText += "<span class='letter'>" + letter + "</span>";
    });
    word.innerHTML = newText;
    // word.innerHTMLをspanで囲む
    word.innerHTML = `<span class="js-lettersfadeInUp_txt">${word.innerHTML}</span>`;
  });
  targets.forEach((el) => {
    if (!el) return;

    //elのopacityを1にする
    gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(el, {
      opacity: 1,
    });
    //elの中のspanを全て取得
    const spans = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(el.querySelectorAll(".letter"));
    // const colors = [
    //   "#F8F711",
    //   "#14F7F8",
    //   "#11F811",
    //   "#F816F8",
    //   "#EA1413",
    //   "#1616F7",
    //   "#F8F711",
    // ];
    //elの中のspanをset
    gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(spans, {
      y: "200%",
    });
    // spanに順番に色をつける
    // spans.forEach((span, index) => {
    //   gsap.set(span, {
    //     color: colors[index % colors.length],
    //   });
    // });
  });

  const elements3 = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-fadeInUpOrder");

  elements3.forEach((el) => {
    gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(el.querySelectorAll(".js-fadeInUpOrder_child"), {
      y: 30,
      opacity: 0,
    });
    const items = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(
      el.querySelectorAll(".js-fadeInUpOrder_child")
    );
    const itemTimeline = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 75%",
        // onEnter: () => {
        //   el.classList.add('-move')
        // }
      },
    });
    itemTimeline.to(items, {
      y: 0,
      opacity: 1,
      duration: 2,
      stagger: 0.3,
      ease: "expo.out",
    });
  });
}
function playScrollAnimation() {
  const targets = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(".js-scrollInMove");
  targets.forEach((el) => {
    if (!el) return;

     const spans = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].utils.toArray(el.querySelectorAll(".letter"));

    gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(el, {
      scrollTrigger: {
        trigger: el,
        start: "top 75%",
        once: true,
        // markers: true,
        onEnter: () => {
        // もしh1が.js-lettersfadeInUpを持っていて、セッションストレージに'worksScrollPos'か'newsScrollPos'があったらスキップ
          if (
            el.classList.contains("js-lettersfadeInUp") &&
            ((sessionStorage.getItem("worksScrollPos") &&
              document.querySelector(".p_works")) ||
              (el.classList.contains("js-lettersfadeInUp") &&
                sessionStorage.getItem("newsScrollPos") &&
                document.querySelector(".p_news")))
          ) {
            // spansを全てy:0にする
            gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(spans, {
              y: 0,
              color: "#fff",
            });
            return;
          } else if (el.classList.contains("js-lettersfadeInUp")) {
            _lettersSlideInUp(spans);
          }
          if (el.classList.contains("-bounce-in")) {
            const delay = el.dataset.delay ? el.dataset.delay : 0;
            gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(el, {
              // elの子要素にクラス'-move'を付与
              delay: delay,
              onComplete: () => {
                el.children[0].classList.add("-move");
              },
            });
          } else {
            el.classList.add("-move");
          }
        },
      },
    });
  });
}



function _lettersSlideInUp(elements) {
  const ttlTimeline = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].timeline();

  //elの中のspanが下から上にフェードイン
  ttlTimeline.to(elements, {
    y: "-40%",
    duration: 0.6,
    ease: "power4.inOut",
    stagger: {
      each: 0.05,
      onComplete: function () {
        gsap__WEBPACK_IMPORTED_MODULE_3__["default"].to(this.targets()[0], {
          y: 1,
          color: "#fff",
          duration: 0.3,
          ease: "circ.in",
        });
      },
    },
  });
}

function aboutParallax() {
  const aboutContainer = document.getElementById("about-container");
  const aboutBg = document.getElementById("about-bg");

  if (!aboutContainer || !aboutBg) return;

  gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(aboutBg, { y: "-10%" });

  const tl = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].timeline({
    scrollTrigger: {
      trigger: aboutContainer,
      start: "top bottom",
      end: "bottom top",
      scrub: true,

    },
  });

  tl.to(aboutBg, {
    y: "-10%",
    duration: 1,
    ease: "none",
  }).to(aboutBg, {
    y: 0,
    duration: 1,
    ease: "none",
  });
}

function scrollNavigation() {
  const nav = document.querySelector('.c_navi_scroll');
  if (!nav) return;
  const bodyHeight = document.body.offsetHeight;
  const footerheight = document.querySelector(".l_footer")? document.querySelector(".l_footer").offsetHeight : 0;
  const footerContactHeight = document.querySelector('.l_footer_contact')? document.querySelector('.l_footer_contact').offsetHeight : 0;

  const horizontalContent = document.querySelector(".p_top_service_horizontal");
  const horizontalContentWidth = horizontalContent ? horizontalContent.offsetWidth : 0;
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + window.innerHeight;
    if (
      scrollPos >
      (bodyHeight +
        horizontalContentWidth * 2) -
        (footerheight + footerContactHeight)
    ) {
      nav.classList.add("is-hidden");
    } else {
      nav.classList.remove("is-hidden");
    }
  });
}

function getPagePos() {
  // .p_worksか.p_newsのページ以外では終了
  if (!document.querySelector(".p_works,.p_news"))
    return;

  // .p_newsのページの場合
  if (document.querySelector(".p_news")) {
    _getScrollPos("news");
  }
  // .p_worksのページの場合
  if (document.querySelector(".p_works")){
    _getScrollPos("works");
  }
}

function setPagePos() {
  // .p_worksか.p_newsのページ以外では終了
  const page = document.querySelector(".p_works, .p_news");
  if (!page) {
    // もしsessionStorageに'works_scrollPos'があったら削除
    if (sessionStorage.getItem("worksScrollPos")) {
      sessionStorage.removeItem("worksScrollPos");
    }
    if (sessionStorage.getItem("newsScrollPos")) {
      sessionStorage.removeItem("newsScrollPos");
    }
    return;
  }

  // .p_newsのページの場合
  if (document.querySelector(".p_news")) {
    _setScrollPos("news");
  }
  // .p_worksのページの場合
  if (document.querySelector(".p_works")) {
    _setScrollPos("works");
  }
}

function _getScrollPos(name) {
  // page内の.c_nav_taxonomiesを取得
  const page = document.querySelector(`.p_${name}`);
  if (!page) return;
  const nav = page.querySelectorAll(".c_nav_taxonomies");
  // nav内のaをクリックした際、スクロール量を保存
  nav.forEach((n) => {
    const links = n.querySelectorAll("a");
    links.forEach((link) => {
      link.addEventListener("click", () => {
        console.log('click');
        sessionStorage.setItem(`${name}ScrollPos`, window.scrollY);
      });
    });
  });
}

function _setScrollPos(name) {
  const scrollPos = sessionStorage.getItem(`${name}ScrollPos`);
  if (scrollPos) {
    window.scrollTo(0, scrollPos);

    // 3秒後にsessionStorageを削除
    setTimeout(() => {
      sessionStorage.removeItem(`${name}ScrollPos`);
    }, 3000);
  }
}

function loadingAnimation() {
  const loading = document.getElementById("loading");
  if (!loading) return;

  const dots = loading.querySelectorAll(".dot");

  // dotsをopacity:0にset
  gsap__WEBPACK_IMPORTED_MODULE_3__["default"].set(dots, {
    opacity: 0,
  });

  const loadingTl = gsap__WEBPACK_IMPORTED_MODULE_3__["default"].timeline({
    repeat: -1,
  });

  loadingTl
    .to(dots[0], {
      opacity: 1,
      duration: 0.3,
    })
    .to(
      dots[1],
      {
        opacity: 1,
        duration: 0.3,
      },
      "-=0.2"
    )
    .to(
      dots[2],
      {
        opacity: 1,
        duration: 0.3,
      },
      "-=0.2"
    )
    .to(
      dots,
      {
        opacity: 0,
        duration: 0.3,
        stagger: 0.2,
      },
      "+=0.2"
    );
}

/** ========================
 * 実行
 * ========================== */
window.addEventListener(
  'DOMContentLoaded',
  () => {
    loadingAnimation();
  },
  false
);
window.addEventListener(
  'load',
  () => {
    getPagePos();
    setPagePos();
    scrollNavigation();
    fnc_scrollAnimation();
    fnc_slideInCircle();
    loopTicker();
    // fnc_headerScroll();
    // fnc_addClassToSide();
    openingAnimation();
    setLettersFadeInUp();
        playScrollAnimation();

    // トップページのみ実行
    if (document.body.classList.contains('p_top')) {
      // fnc_topMvAnimation();
      animation();
      fnc_topHorizontalScroll();
      fnc_scrollInWorks();
      aboutParallax();
    }
  },
  false
);


/***/ }),

/***/ "./src/pulpo/assets/scripts/mediaQuery.js":
/*!************************************************!*\
  !*** ./src/pulpo/assets/scripts/mediaQuery.js ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// ブレイクポイント
const BREAKPOINTS = {
  spl: 376,
  pc: 768,
  lg: 980,
  xl: 1440
}

const mq = ((bp) => {
  class MQ {
    matchMedia(bp) {
      return window.matchMedia(`(min-width: ${BREAKPOINTS[bp]}px)`);
    }
    isMq(bp) {
      const MEDIA_QUERY = this.matchMedia(bp);
      // ブレイクポイント以上か判定
      return MEDIA_QUERY.matches;
    }
  }

  return new MQ();
})();

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (mq);


/***/ }),

/***/ "./src/pulpo/assets/scripts/modal.js":
/*!*******************************************!*\
  !*** ./src/pulpo/assets/scripts/modal.js ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var gsap__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! gsap */ "./node_modules/gsap/index.js");
/* harmony import */ var _bodyScrollFixed__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./bodyScrollFixed */ "./src/pulpo/assets/scripts/bodyScrollFixed.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.js");
/**
 * モーダル
 */



const MODAL_OPEN_TRIGGER = '.js-modal_open';
const MODAL_CLOSE_TRIGGER = '.js-modal_close';
const MODAL_CONTAINER = '.js-modal';
const OPEN_CLASS = 'is-opened';
const CLOSE_CLASS = 'is-closing';
const SPEED = 400;

/** ========================
 * モーダル共通設定
 * ========================== */
function _modalInit(target) {
  const target_modal = document.getElementById(target);
  const content = target_modal.querySelector(".c_modal_content");
  console.log(content);
  gsap__WEBPACK_IMPORTED_MODULE_1__["default"].set(content, {
    scale: 0.3,
  });

  if (target_modal) {
    (0,_bodyScrollFixed__WEBPACK_IMPORTED_MODULE_0__.bodyScrollFixed)(true); //スクロール停止
    target_modal.style.display = 'block';
    target_modal.classList.add(OPEN_CLASS);

    // contentをgsapでアニメーション
    gsap__WEBPACK_IMPORTED_MODULE_1__["default"].to(content, {
      scale: 1,
      duration: 0.7,
      ease: "Bounce.easeOut",
    });

    // //アニメーション用のクラスを削除
    // setTimeout(function () {
    //   target_modal.classList.remove(OPEN_CLASS);
    // }, SPEED);
  }
}

//閉じる
function _modalCloseInit(target) {
  let target_modal = document.getElementById(target);
  if (target_modal) {
    target_modal.classList.add(CLOSE_CLASS);

    // アニメーション用のクラスを削除
    setTimeout(function () {
      target_modal.classList.remove(OPEN_CLASS);
      target_modal.style.display = 'none';
      target_modal.classList.remove(CLOSE_CLASS);
      // モーダルが閉じたときスクロール復活
      (0,_bodyScrollFixed__WEBPACK_IMPORTED_MODULE_0__.bodyScrollFixed)(false); // スクロール復活
    }, SPEED);
  }

  return false;
}

//ボタンクリックでモーダル開く
function _modalOpenInit() {
  document.querySelectorAll(MODAL_OPEN_TRIGGER).forEach(function(trigger) {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();

      // 開くモーダルターゲットを取得
      let target = this.getAttribute('data-target');
      let targetModal = document.getElementById(target);

      // すでに開いているモーダルがあれば閉じる
      document.querySelectorAll(MODAL_CONTAINER).forEach(function(modal) {
        if (modal !== targetModal) {
          modal.style.display = 'none';
        }
      });

      _modalInit(target);
    });
  });
}

/** ========================
 * ボタン押下時にモーダル出現
 * ========================== */
function fnc_modalCtrl() {
  // モーダルウィンドウを開く
  _modalOpenInit();

  // モーダルウィンドウを閉じる
  $(MODAL_CLOSE_TRIGGER).on('click', function (e) {
    //ターゲットを取得
    let target = $(e.target).parents(MODAL_CONTAINER).attr('id');
    e.preventDefault();
    _modalCloseInit(target);
  });
}

function fnc_setHoverUpBtn () {
  const hoverUpBtns = document.querySelectorAll('.js-hoverUp');
  hoverUpBtns.forEach(function(btn) {
    if (!btn) return;

    const text = btn.textContent;
    btn.innerHTML = `<span>${text}</span>`;
    // btn.innerHTMLを後ろに追加
    btn.innerHTML += `<span>${text}</span>`;

    //もしbtnがaタグならbtn.innerHTMLをspanで囲む
    if (btn.tagName === 'A') {
      btn.innerHTML = `<span class="js-hoverUp_txt">${btn.innerHTML}</span>`;
    }
  });
}


function acceptanceCheck() {
  const form = document.querySelector(".wpcf7-form");
  if (!form) return;
  const required = form.querySelectorAll(
    ".wpcf7-validates-as-required,.js-acceptanceCheck"
  );
  let requiredArray = {};
  const submit = form.querySelector("button[type='submit']");

  if (required.length > 0 && submit) {
    // Initialize requiredArray for all required fields
    required.forEach((el) => {
      if (!el.name) return;
      if (el.type === "checkbox" || el.type === "radio") {
        if (!el.checked) {
          requiredArray[el.name] = false;
        }
      } else if (el.value === "") {
        requiredArray[el.name] = false;
      }
    });

    // Set initial state of submit button
    submit.disabled = Object.keys(requiredArray).length > 0;

    required.forEach((el) => {
      if (!el.name) return;
      // inputもしくはchangeイベントを監視するように変更
      // elがcheckboxの場合はchangeイベントを監視
      if (el.type === "checkbox" || el.type === "radio") {
        el.addEventListener("change", () => {
          if (el.checked) {
            delete requiredArray[el.name];
          } else {
            requiredArray[el.name] = false;
          }
          submit.disabled = Object.keys(requiredArray).length > 0;
        });
        return;
      }
      el.addEventListener("input", () => {
        if (el.value === "") {
          requiredArray[el.name] = false;
        } else {
          delete requiredArray[el.name];
        }
        submit.disabled = Object.keys(requiredArray).length > 0;
      });
    });
  }
}






/** ========================
 * 実行
 * ========================== */
window.addEventListener(
  'load',
  () => {
    fnc_modalCtrl();
    fnc_setHoverUpBtn();


    acceptanceCheck();

    // fnc_sessionLogoutModal();
    // fnc_logoutModal();
    // fnc_modalRefresh();
  },
  false
);


/***/ }),

/***/ "./src/pulpo/assets/scripts/smoothScroll.js":
/*!**************************************************!*\
  !*** ./src/pulpo/assets/scripts/smoothScroll.js ***!
  \**************************************************/
/***/ (() => {

/**
 * smoothScroll
 */


function fnc_smoothScroll() {
  // URLのハッシュを取得
  const hash = location.hash;
  if (!hash) return;

  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  // スクロール先の要素を取得
  const TARGET = document.getElementById(hash.substring(1));
  if (!TARGET) return;

  setTimeout(() => {

  // ヘッダー高さ
  const headerHeight = document.querySelector(".l_header").offsetHeight;

  // TARGETの位置を取得
  const targetPosition =
    TARGET.getBoundingClientRect().top + window.pageYOffset - headerHeight;
  // スクロール
  window.scrollTo({
    top: targetPosition - 100, // 30pxの余白を追加
    behavior: "smooth", // スムーズスクロール
  });
}, 10); // 少し遅延を入れることで、ページの読み込みが完了してからスクロールする
}

function fnc_smoothScrollBtn() {
  // aを取得
  const $smoothScrollBtns = document.querySelectorAll("a");
  $smoothScrollBtns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {

        // URLのハッシュを取得
        const hash = this.getAttribute("href");
        if (!hash) return;

        // スクロール先の要素を取得
        const TARGET = document.getElementById(hash.substring(1));
        if (!TARGET) return;

        e.preventDefault();

        // ヘッダー高さ
        const headerHeight = document.querySelector(".l_header").offsetHeight;

        // TARGETの位置を取得
        const targetPosition = TARGET.getBoundingClientRect().top + window.pageYOffset - headerHeight
        // スクロール
        window.scrollTo({
          top: targetPosition　- 100, // 30pxの余白を追加
          behavior: "smooth"  // スムーズスクロール
        });
    });
  });
}

/** ========================
 * 実行
 * ========================== */
window.addEventListener(
  "DOMContentLoaded",
  () => {
    fnc_smoothScrollBtn();
  },
  false
);
window.addEventListener(
  "load",
  () => {
    fnc_smoothScroll();

  },
  false
);


/***/ }),

/***/ "./src/pulpo/assets/scripts/swiper.js":
/*!********************************************!*\
  !*** ./src/pulpo/assets/scripts/swiper.js ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var swiper_bundle__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! swiper/bundle */ "./node_modules/swiper/swiper-bundle.mjs");
/**
 * swiper を使用したスライダー
 */

// swiperの読み込み


  // サービス紹介のTV風スライダー
  const fnc_swiper = () => {

    const slider = document.querySelector(".js_service_slider");
    if (!slider) return;

    new swiper_bundle__WEBPACK_IMPORTED_MODULE_0__["default"](slider, {
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      slidesPerView: 1,
      spaceBetween: 20,
    });
  };


/** ========================
 * 実行
 * ========================== */
window.addEventListener(
  "DOMContentLoaded",
  () => {
    fnc_swiper();
  },
  false
);


/***/ }),

/***/ "./src/pulpo/assets/scripts/tab.js":
/*!*****************************************!*\
  !*** ./src/pulpo/assets/scripts/tab.js ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.js");
/**
 * tab
 */

function fnc_tab(){

  const nav = document.querySelectorAll(".js-tab-nav");

  // タブの切り替え
  // .js-tab-navの直下liの中のbuttonをクリックしたら
  nav.forEach(function (element) {
    // elementの直下liの中のbuttonを全て取得
   const buttons = element.querySelectorAll("li > button");
   buttons.forEach(function (button) {
     button.addEventListener("click", function (e) {

       // ページ遷移を止める
       e.preventDefault();
       // thisの祖先要素の.js-tab-navを取得
      var parent = this.closest(".js-tab-nav");
      // thisの子要素のbuttonのclassを削除
      parent.querySelectorAll("button").forEach(function (element) {
        element.classList.remove("is-active");
      });
      // クリックしたbuttonのdata-targetを取得
      var target = this.getAttribute("data-target");
      // クリックしたbuttonにis-activeをつける
      this.classList.add("is-active");



      const tabContent = parent.nextElementSibling;



      // parentの次の要素の.js-tab-contentの直下divを非表示
      tabContent
        .querySelectorAll("div")
        .forEach(function (element) {
          element.classList.remove("is-active");
        });

      document.getElementById(target).classList.add("is-active");
    });
  });

  // buttonsの最初の要素をクリック
  buttons[0].click();
});

  //パラメータtabがある場合、tabを表示
  var url = new URL(window.location.href);
  var tab = url.searchParams.get("tab");

  if (tab) {

    var tabNav = document.querySelector(
      '.js-tab-nav > li > button[data-target="' + tab + '"]'
    );
    if (tabNav) {
      tabNav.click();
    }
        var speed = 0;
        var header = $(".l_header").outerHeight() + 10;
        var target = $("#tab");
        var position = target.offset().top;
        setTimeout(function () {
          window.scrollTo(0, position - header);
        }, 300);
  }


}


/** ========================
 * 実行
 * ========================== */
window.addEventListener(
  "DOMContentLoaded",
  () => {
    fnc_tab();
  },
  false
);


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"common": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = globalThis["webpackChunkpulpo"] = globalThis["webpackChunkpulpo"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["vendor"], () => (__webpack_require__("./src/pulpo/assets/scripts/entry.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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QUFDQSxHQUFHO0FBQ0g7QUFDQTs7Ozs7OztVQ3BGQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBOztVQUVBO1VBQ0E7Ozs7O1dDekJBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EsK0JBQStCLHdDQUF3QztXQUN2RTtXQUNBO1dBQ0E7V0FDQTtXQUNBLGlCQUFpQixxQkFBcUI7V0FDdEM7V0FDQTtXQUNBLGtCQUFrQixxQkFBcUI7V0FDdkM7V0FDQTtXQUNBLEtBQUs7V0FDTDtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7Ozs7O1dDM0JBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQSxpQ0FBaUMsV0FBVztXQUM1QztXQUNBOzs7OztXQ1BBO1dBQ0E7V0FDQTtXQUNBO1dBQ0EseUNBQXlDLHdDQUF3QztXQUNqRjtXQUNBO1dBQ0E7Ozs7O1dDUEE7Ozs7O1dDQUE7V0FDQTtXQUNBO1dBQ0EsdURBQXVELGlCQUFpQjtXQUN4RTtXQUNBLGdEQUFnRCxhQUFhO1dBQzdEOzs7OztXQ05BOztXQUVBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTs7V0FFQTs7V0FFQTs7V0FFQTs7V0FFQTs7V0FFQTs7V0FFQTs7V0FFQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQSxNQUFNLHFCQUFxQjtXQUMzQjtXQUNBO1dBQ0E7V0FDQTtXQUNBO1dBQ0E7V0FDQTtXQUNBOztXQUVBO1dBQ0E7V0FDQTs7Ozs7VUVoREE7VUFDQTtVQUNBO1VBQ0E7VUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL3B1bHBvLy4vc3JjL3B1bHBvL2Fzc2V0cy9zY3JpcHRzL2FjY29yZGlvbi5qcyIsIndlYnBhY2s6Ly9wdWxwby8uL3NyYy9wdWxwby9hc3NldHMvc2NyaXB0cy9ib2R5U2Nyb2xsRml4ZWQuanMiLCJ3ZWJwYWNrOi8vcHVscG8vLi9zcmMvcHVscG8vYXNzZXRzL3NjcmlwdHMvZW50cnkuanMiLCJ3ZWJwYWNrOi8vcHVscG8vLi9zcmMvcHVscG8vYXNzZXRzL3NjcmlwdHMvZmxvcG92ZXJNZW51LmpzIiwid2VicGFjazovL3B1bHBvLy4vc3JjL3B1bHBvL2Fzc2V0cy9zY3JpcHRzL2Zvcm0uanMiLCJ3ZWJwYWNrOi8vcHVscG8vLi9zcmMvcHVscG8vYXNzZXRzL3NjcmlwdHMvZ3NhcC5qcyIsIndlYnBhY2s6Ly9wdWxwby8uL3NyYy9wdWxwby9hc3NldHMvc2NyaXB0cy9tZWRpYVF1ZXJ5LmpzIiwid2VicGFjazovL3B1bHBvLy4vc3JjL3B1bHBvL2Fzc2V0cy9zY3JpcHRzL21vZGFsLmpzIiwid2VicGFjazovL3B1bHBvLy4vc3JjL3B1bHBvL2Fzc2V0cy9zY3JpcHRzL3Ntb290aFNjcm9sbC5qcyIsIndlYnBhY2s6Ly9wdWxwby8uL3NyYy9wdWxwby9hc3NldHMvc2NyaXB0cy9zd2lwZXIuanMiLCJ3ZWJwYWNrOi8vcHVscG8vLi9zcmMvcHVscG8vYXNzZXRzL3NjcmlwdHMvdGFiLmpzIiwid2VicGFjazovL3B1bHBvL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL3B1bHBvL3dlYnBhY2svcnVudGltZS9jaHVuayBsb2FkZWQiLCJ3ZWJwYWNrOi8vcHVscG8vd2VicGFjay9ydW50aW1lL2NvbXBhdCBnZXQgZGVmYXVsdCBleHBvcnQiLCJ3ZWJwYWNrOi8vcHVscG8vd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL3B1bHBvL3dlYnBhY2svcnVudGltZS9oYXNPd25Qcm9wZXJ0eSBzaG9ydGhhbmQiLCJ3ZWJwYWNrOi8vcHVscG8vd2VicGFjay9ydW50aW1lL21ha2UgbmFtZXNwYWNlIG9iamVjdCIsIndlYnBhY2s6Ly9wdWxwby93ZWJwYWNrL3J1bnRpbWUvanNvbnAgY2h1bmsgbG9hZGluZyIsIndlYnBhY2s6Ly9wdWxwby93ZWJwYWNrL2JlZm9yZS1zdGFydHVwIiwid2VicGFjazovL3B1bHBvL3dlYnBhY2svc3RhcnR1cCIsIndlYnBhY2s6Ly9wdWxwby93ZWJwYWNrL2FmdGVyLXN0YXJ0dXAiXSwic291cmNlc0NvbnRlbnQiOlsiLyoqXG4gKiDjgqLjgrPjg7zjg4fjgqPjgqrjg7NcbiAqL1xuXG5jb25zdCBTUEVFRCA9IDIwMDtcblxuXG4vKiogPT09PT09PT09PT09PT09PT09PT09PT09XG4gKiDjgqLjgrPjg7zjg4fjgqPjgqrjg7NcbiAqID09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG4vLyBmdW5jdGlvbiBmbmNfYWNjb3JkaW9uQnRuKCkge1xuLy8gICAvLyAuanMtYWNjb3JkaW9uX2J0buOCkuWPluW+l1xuLy8gICBjb25zdCAkYWNjb3JkaW9uQnRucyA9ICQoXCIuanMtYWNjb3JkaW9uX2J0blwiKTtcbi8vICAgJGFjY29yZGlvbkJ0bnMuZWFjaChmdW5jdGlvbiAoKSB7XG4vLyAgICAgLy8gLmpzLWFjY29yZGlvbl9idG7jga7opqropoHntKDjgpLlj5blvpdcbi8vICAgICBjb25zdCAkYWNjb3JkaW9uID0gJCh0aGlzKS5wYXJlbnQoKTtcbi8vICAgICAvLyAuanMtYWNjb3JkaW9uX2J0buOBruasoeOBruimgee0oOOCkuWPluW+l1xuLy8gICAgIGNvbnN0ICRuZXh0ID0gJGFjY29yZGlvbi5uZXh0KCk7XG4vLyAgICAgLy8gLmpzLWFjY29yZGlvbl9idG7jga7mrKHjga7opoHntKDjgpLpnZ7ooajnpLrjgavjgZnjgotcbi8vICAgICAkbmV4dC5oaWRlKCk7XG5cbi8vICAgICAvLyAuanMtYWNjb3JkaW9uX2J0buOCkuOCr+ODquODg+OCr+OBl+OBn+OCiVxuLy8gICAgICQodGhpcykub24oXCJjbGlja1wiLCBmdW5jdGlvbiAoZSkge1xuLy8gICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuLy8gICAgICAgLy8g6Kaq6KaB57Sg44KS5Y+W5b6XXG4vLyAgICAgICBjb25zdCAkcGFyZW50ID0gJCh0aGlzKS5wYXJlbnQoKTtcbi8vICAgICAgIC8vIOimquimgee0oOOBq2lzLW9wZW5lZOOCr+ODqeOCueOCkuS7mOS4jlxuLy8gICAgICAgJHBhcmVudC50b2dnbGVDbGFzcyhcImlzLW9wZW5lZFwiKTtcbi8vICAgICAgIC8vIOasoeOBruimgee0oOOCkuOCueODqeOCpOODieODiOOCsOODq1xuLy8gICAgICAgJG5leHQuc2xpZGVUb2dnbGUoU1BFRUQpO1xuLy8gICAgIH0pO1xuLy8gICB9KTtcbi8vIH1cblxuZnVuY3Rpb24gZm5jX2FjY29yZGlvbkJ0bigpIHtcbiAgLy8gLmpzLWFjY29yZGlvbl9kbCA+IGR0LCAuanMtYWNjb3JkaW9uX2J0buOBruebtOW+jOOBrmRk44KS6Z2e6KGo56S6XG4gICQoXCIuanMtYWNjb3JkaW9uX2RsID4gZHQsIC5qcy1hY2NvcmRpb25fYnRuXCIpLm5leHQoKS5oaWRlKCk7XG4gICQoXCIuanMtYWNjb3JkaW9uX2RsID4gZHQsIC5qcy1hY2NvcmRpb25fYnRuXCIpLm9uKFwiY2xpY2tcIiwgZnVuY3Rpb24gKGUpIHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgJCh0aGlzKS50b2dnbGVDbGFzcyhcImlzLW9wZW5lZFwiKTtcbiAgICAkKHRoaXMpLm5leHQoKS5zbGlkZVRvZ2dsZShTUEVFRCk7XG4gIH0pO1xuXG4gICQoXCIuanMtbW9yZVwiKS5vbihcImNsaWNrXCIsIGZ1bmN0aW9uIChlKSB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIC8vIOebtOWJjeOBri5qcy1tb3JlX2JveOOBruWtkOimgee0oC5qcy1tb3JlX2JveF9pdGVtLmhpZGRlbuOBruS4gOeVquWJjeOCkuWPluW+l1xuICAgIGNvbnN0ICRpdGVtID0gJCh0aGlzKVxuICAgICAgLnByZXYoXCIuanMtbW9yZV9ib3hcIilcbiAgICAgIC5jaGlsZHJlbihcIi5oaWRkZW4uanMtbW9yZV9ib3hfaXRlbVwiKTtcblxuICAgICRpdGVtLmVxKDApLnNsaWRlVG9nZ2xlKFNQRUVELCBmdW5jdGlvbiAoZSkge1xuICAgICAgJCh0aGlzKS5yZW1vdmVDbGFzcyhcImhpZGRlblwiKTtcbiAgICB9KTtcbiAgICBpZiAoJGl0ZW0ubGVuZ3RoID09IDEpIHtcbiAgICAgICQodGhpcykuZmFkZU91dCgpO1xuICAgIH1cbiAgfSk7XG59XG5cblxuLyoqID09PT09PT09PT09PT09PT09PT09PT09PVxuICog5a6f6KGMXG4gKiA9PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXG4gIFwiRE9NQ29udGVudExvYWRlZFwiLFxuICAoKSA9PiB7XG4gICAgZm5jX2FjY29yZGlvbkJ0bigpO1xuICB9LFxuICBmYWxzZVxuKTtcbiIsIi8qKlxuICog44Oi44O844OA44Or44CB44OK44OT44Gu5Ye654++5pmC44Gr6IOM5pmv44Gu44K544Kv44Ot44O844Or5Zu65a6aXG4gKi9cblxuZXhwb3J0IGNvbnN0IGJvZHlTY3JvbGxGaXhlZCA9IGlzRml4ZWQgPT4ge1xuICAgIC8v44K544Kv44Ot44O844Or5Zu65a6a55So44OZ44O844K5c3R5bGVcbiAgICBjb25zdCBzdHlsZXMgPSB7XG4gICAgICAgIHBvc2l0aW9uOiAnZml4ZWQnLFxuICAgICAgICB0b3A6IDAsXG4gICAgICAgIGxlZnQ6IDAsXG4gICAgICAgIHdpZHRoOiAnMTAwJScsXG4gICAgICAgIGJveFNpemluZzogJ2JvcmRlci1ib3gnLFxuICAgICAgICBwYWRkaW5nUmlnaHQ6IDBcbiAgICB9O1xuICAgIGNvbnN0IGJvZHkgPSBkb2N1bWVudC5ib2R5O1xuICAgIGNvbnN0IGh0bWwgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQ7XG5cbiAgICAvL+OCueOCr+ODreODvOODq+WbuuWumlxuICAgIGlmIChpc0ZpeGVkKSB7XG4gICAgICAgIC8vc3R5bGXoqK3lrppcbiAgICAgICAgY29uc3Qgc2Nyb2xsWSA9IHdpbmRvdy5wYWdlWU9mZnNldCB8fCBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc2Nyb2xsVG9wO1xuICAgICAgICBzdHlsZXMudG9wID0gKHNjcm9sbFkgKiAtMSkgKyAncHgnO1xuICAgICAgICBzdHlsZXMucGFkZGluZ1JpZ2h0ID0gKHdpbmRvdy5pbm5lcldpZHRoIC0gZG9jdW1lbnQuYm9keS5jbGllbnRXaWR0aCkgKyAncHgnO1xuICAgICAgICBPYmplY3Qua2V5cyhzdHlsZXMpLmZvckVhY2goa2V5ID0+IHtcbiAgICAgICAgICAgIGJvZHkuc3R5bGVba2V5XSA9IHN0eWxlc1trZXldO1xuICAgICAgICB9KTtcblxuICAgICAgICBodG1sLmNsYXNzTGlzdC5hZGQoJ2lzLWZpeGVkJyk7XG5cbiAgICB9IGVsc2Uge1xuICAgICAgICAvL+OCueOCr+ODreODvOODq+WbuuWumuino+mZpFxuXG4gICAgICAgIC8v44K544Kv44Ot44O844Or5L2N572u5Y+W5b6XXG4gICAgICAgIGNvbnN0IHNjcm9sbFkgPSBwYXJzZUludChib2R5LnN0eWxlLnRvcCB8fCAnMCcpO1xuXG4gICAgICAgIC8vc3R5bGXop6PpmaRcbiAgICAgICAgT2JqZWN0LmtleXMoc3R5bGVzKS5mb3JFYWNoKGtleSA9PiB7XG4gICAgICAgICAgICBib2R5LnN0eWxlW2tleV0gPSAnJztcbiAgICAgICAgfSk7XG4gICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgIGh0bWwuY2xhc3NMaXN0LnJlbW92ZShcImlzLWZpeGVkXCIpO1xuICAgICAgICB9LCAzMDApO1xuXG5cbiAgICAgICAgLy/jgrnjgq/jg63jg7zjg6vkvY3nva7oqK3lrppcbiAgICAgICAgd2luZG93LnNjcm9sbFRvKDAsIHNjcm9sbFkgKiAtMSk7XG4gICAgfVxufVxuIiwiLy9bQ1NT6Kqt44G/6L6844G/XT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4vLyBpbXBvcnQgc2NzcyBmcm9tICd+L2Fzc2V0cy9zY3NzL21haW4uc2Nzcydcbi8vPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT1cblxuLy9qUXVlcnnjgpLkvb/nlKjjgZnjgovloLTlkIjjga/lv4XpoIhcbmltcG9ydCAkIGZyb20gJ2pxdWVyeSdcblxuLy8g6KaG44GE44GL44G244GV44KL44Oh44OL44Ol44O8XG5yZXF1aXJlKCcuL2Zsb3BvdmVyTWVudScpXG5cbi8v44Ki44OL44Oh44O844K344On44OzXG5yZXF1aXJlKCcuL2dzYXAnKVxuXG4vLyDjg6Ljg7zjg4Djg6tcbnJlcXVpcmUoXCIuL21vZGFsXCIpO1xuXG4vLyDjgqLjgrPjg7zjg4fjgqPjgqrjg7NcbnJlcXVpcmUoXCIuL2FjY29yZGlvblwiKTtcblxuLy8g44K544Og44O844K544K544Kv44Ot44O844OrXG5yZXF1aXJlKFwiLi9zbW9vdGhTY3JvbGxcIik7XG5cbi8vIOODleOCqeODvOODoFxucmVxdWlyZShcIi4vZm9ybVwiKTtcblxuLy8gc3dpcGVyXG5yZXF1aXJlKFwiLi9zd2lwZXJcIik7XG5cbi8vIHRhYlxucmVxdWlyZShcIi4vdGFiXCIpO1xuIiwiLyoqXG4gKiDopobjgYTjgYvjgbbjgZXjgovjg6Hjg4vjg6Xjg7xcbiAqL1xuaW1wb3J0IG1xIGZyb20gJy4vbWVkaWFRdWVyeSdcblxuLyoqID09PT09PT09PT09PT09PT09PT09PT09PVxuICog44Oh44OL44Ol44O85YWx6YCa6Kit5a6aXG4gKiA9PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xuXG5jb25zdCBCT0RZID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcImJvZHlcIik7XG5jb25zdCBNRU5VX1RPR0dMRV9UUklHR0VSID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJmbG9wb3Zlck1lbnVfYnRuXCIpO1xuY29uc3QgTUVOVSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmbG9wb3Zlck1lbnUnKTtcbmNvbnN0IE1FTlVfTElOS1MgPSBNRU5VLnF1ZXJ5U2VsZWN0b3JBbGwoXCJhXCIpO1xuY29uc3QgVEVYVCA9IE1FTlVfVE9HR0xFX1RSSUdHRVIucXVlcnlTZWxlY3RvcihcIi5sX2hlYWRlcl9tZW51LWJ0bl90eHRcIik7XG5jb25zdCBPUEVOX0NMQVNTID0gXCJpcy1tZW51LW9wZW5lZFwiO1xuY29uc3QgQ0xPU0VfQ0xBU1MgPSBcImlzLW1lbnUtY2xvc2luZ1wiO1xuY29uc3QgU1BFRUQgPSA1MDA7XG5cbi8v6ZaJ44GY44KLXG5mdW5jdGlvbiBfbWVudUNsb3NlKCkge1xuICBCT0RZLmNsYXNzTGlzdC5hZGQoQ0xPU0VfQ0xBU1MpO1xuICBCT0RZLmNsYXNzTGlzdC5yZW1vdmUoT1BFTl9DTEFTUyk7XG4gIC8vIOODhuOCreOCueODiOOCkuaIu+OBmVxuICBURVhULnRleHRDb250ZW50ID0gXCJNRU5VXCI7XG5cbiAgLy/jgrnjgq/jg63jg7zjg6vlvqnmtLtcbiAgQk9EWS5zdHlsZS5vdmVyZmxvdyA9IFwiXCI7XG5cbiAgLy/jgqLjg4vjg6Hjg7zjgrfjg6fjg7PnlKjjga7jgq/jg6njgrnjgpLliYrpmaRcbiAgc2V0VGltZW91dChmdW5jdGlvbiAoKSB7XG4gICAgQk9EWS5jbGFzc0xpc3QucmVtb3ZlKENMT1NFX0NMQVNTKTtcbiAgfSwgU1BFRUQpO1xufVxuXG4vL+ODnOOCv+ODs+OCr+ODquODg+OCr+OBp+ODoeODi+ODpeODvOmWi+OBj1xuZnVuY3Rpb24gX21lbnVPcGVuKCkge1xuICBpZiAoIUJPRFkpIHJldHVybjtcbiAgQk9EWS5zdHlsZS5vdmVyZmxvdyA9ICdoaWRkZW4nXG4gIEJPRFkuY2xhc3NMaXN0LmFkZChPUEVOX0NMQVNTKVxuICAvLyDjg4bjgq3jgrnjg4jjgpLlpInmm7RcbiAgVEVYVC50ZXh0Q29udGVudCA9IFwiQ0xPU0VcIjtcbn1cblxuLy/jg5zjgr/jg7Pjgq/jg6rjg4Pjgq9cbmZ1bmN0aW9uIF9tZW51Q2xpY2soKSB7XG4gIGNvbnN0IE1FTlVfVE9HR0xFX1RSSUdHRVIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImZsb3BvdmVyTWVudV9idG5cIik7XG4gIGlmICghTUVOVV9UT0dHTEVfVFJJR0dFUikgcmV0dXJuO1xuICAvLyDjg6Hjg4vjg6Xjg7zjgpLplovjgY/jg5zjgr/jg7PjgpLjgq/jg6rjg4Pjgq/jgZfjgZ/jgajjgY3jga7lh6bnkIZcbiAgTUVOVV9UT0dHTEVfVFJJR0dFUi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGZ1bmN0aW9uIChlKSB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpXG4gICAgaWYgKEJPRFkuY2xhc3NMaXN0LmNvbnRhaW5zKE9QRU5fQ0xBU1MpKSB7XG4gICAgICAvLyDjg6Hjg4vjg6Xjg7zjgpLplonjgZjjgotcbiAgICAgIF9tZW51Q2xvc2UoKVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyDjg6Hjg4vjg6Xjg7zjgpLplovjgY9cbiAgICAgIF9tZW51T3BlbigpXG4gICAgfVxuICB9KVxufVxuXG4vL+ODoeODi+ODpeODvOWGheODquODs+OCr+OCr+ODquODg+OCr1xuZnVuY3Rpb24gX21lbnVMaW5rQ2xpY2soKSB7XG4gIGlmICghTUVOVV9MSU5LUykgcmV0dXJuO1xuICAvLyDjg6Hjg4vjg6Xjg7zlhoXjga7jg6rjg7Pjgq/jgpLjgq/jg6rjg4Pjgq/jgZfjgZ/jgajjgY3jga7lh6bnkIZcbiAgTUVOVV9MSU5LUy5mb3JFYWNoKGxpbmsgPT4ge1xuICAgIGxpbmsuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBmdW5jdGlvbiAoKSB7XG4gICAgICAvLyDjg6Hjg4vjg6Xjg7zjgpLplonjgZjjgotcbiAgICAgIF9tZW51Q2xvc2UoKTtcbiAgICB9KTtcbiAgfSk7XG59XG5cbi8qKiA9PT09PT09PT09PT09PT09PT09PT09PT1cbiAqIOODnOOCv+ODs+aKvOS4i+aZguOBq+ODoeODi+ODpeODvOWHuuePvlxuICogPT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cbmZ1bmN0aW9uIGZuY19mbG9wb3Zlck1lbnVDdHJsKCkge1xuICBpZiAoIW1xLmlzTXEoJ2xnJykpIHtcbiAgICAvLyDjg6Hjg4vjg6Xjg7zjgq/jg6rjg4Pjgq9cbiAgICBfbWVudUNsaWNrKClcbiAgICAvLyDjg6Hjg4vjg6Xjg7zjgpLplonjgZjjgotcbiAgICBfbWVudUxpbmtDbGljaygpXG4gIH0gZWxzZSB7XG4gICAgaWYoQk9EWS5jbGFzc0xpc3QuY29udGFpbnMoT1BFTl9DTEFTUykpIHtcbiAgICAgIC8vIOODoeODi+ODpeODvOOBjOmWi+OBhOOBpuOBhOOCi+WgtOWQiOOBr+mWieOBmOOCi1xuICAgICAgX21lbnVDbG9zZSgpXG4gICAgfVxuICAgIC8vIOODoeODi+ODpeODvOOCkumWi+OBj+ODnOOCv+ODs+OBruOCpOODmeODs+ODiOOCkuOCquODlVxuICAgIE1FTlVfVE9HR0xFX1RSSUdHRVIucmVtb3ZlRXZlbnRMaXN0ZW5lcignY2xpY2snLCBfbWVudUNsaWNrKTtcbiAgICAvLyDjg6Hjg4vjg6Xjg7zlhoXjg6rjg7Pjgq/jga7jgqTjg5njg7Pjg4jjgpLjgqrjg5VcbiAgICBNRU5VX0xJTktTLmZvckVhY2gobGluayA9PiB7XG4gICAgICBsaW5rLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgX21lbnVMaW5rQ2xpY2spO1xuICAgIH0pO1xuICB9XG59XG5tcS5tYXRjaE1lZGlhKCdsZycpLmFkZExpc3RlbmVyKGZuY19mbG9wb3Zlck1lbnVDdHJsKSAvLyDjg6rjgrXjgqTjgrrmmYLlrp/ooYxcblxuLyoqID09PT09PT09PT09PT09PT09PT09PT09PVxuICog5a6f6KGMXG4gKiA9PT09PT09PT09PT09PT09PT09PT09PT09PSAqL1xud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXG4gICdsb2FkJyxcbiAgKCkgPT4ge1xuICAgIGZuY19mbG9wb3Zlck1lbnVDdHJsKClcbiAgfSxcbiAgZmFsc2VcbilcbiIsImZ1bmN0aW9uIGlucHV0RmlsZUNoYW5nZSgpIHtcbiAgLy8gLmNfZm9ybS10ZXh044GudHlwZeOBjGZpbGXjgpLmjIHjgaRpbnB1dOimgee0oOOCkuWFqOOBpuWPluW+l1xuICBjb25zdCBpbnB1dHMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcuY19mb3JtLWZpbGVbdHlwZT1cImZpbGVcIl0nKTtcbiAgLy8gaW5wdXRz44GM5a2Y5Zyo44GX44Gq44GE5aC05ZCI44Gv5Yem55CG44KS57WC5LqGXG4gIGlmIChpbnB1dHMubGVuZ3RoID09PSAwKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIC8vIOOCouODreODvOmWouaVsOOBp2lucHV0c+WFqOOBpuOBq+S4i+iomOOBruWHpueQhuOCkuihjOOBhlxuICBpbnB1dHMuZm9yRWFjaCgoaW5wdXQpID0+IHtcbiAgICAvLyDlhaXlipvjgZfjgZ/pmptjbGFzcyctaW5wdXQn44KS5LuY5LiO44GZ44KLY2hhbmdl44Kk44OZ44Oz44OI44KS55m654GrXG4gICAgaW5wdXQuYWRkRXZlbnRMaXN0ZW5lcignY2hhbmdlJywgZnVuY3Rpb24gKCkge1xuICAgICAgLy8gaW5wdXTjga7lgKTjgpLlj5blvpdcbiAgICAgIGNvbnN0IHZhbHVlID0gdGhpcy52YWx1ZTtcbiAgICAgIC8vIGlucHV044Gu5YCk44GM56m644Gn44Gq44GE5aC05ZCI44GvY2xhc3MnLWlucHV0J+OCkuS7mOS4jlxuICAgICAgaWYgKHZhbHVlKSB7XG4gICAgICAgIGlucHV0LmNsYXNzTGlzdC5hZGQoJy1pbnB1dCcpO1xuICAgICAgICBfaW5zZXJ0RGVsZXRlQnRuKGlucHV0KTtcbiAgICAgICAgLy8gX2luc2VydEZpbGVOYW1lKHZhbHVlLCBpbnB1dCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpbnB1dC5jbGFzc0xpc3QucmVtb3ZlKCctaW5wdXQnKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfSk7XG59O1xuXG5mdW5jdGlvbiBfaW5zZXJ0RGVsZXRlQnRuKGlucHV0KSB7XG4gIC8vIGlucHV044Gu5YWE5byf6KaB57Sg44KSc3BhbuOBp+S9nOaIkFxuICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gIC8vIGJ0buOBq2NsYXNz44KS5LuY5LiOXG4gIGJ0bi5jbGFzc0xpc3QuYWRkKCdjX2Zvcm0tZGVsZXRlJyk7XG4gIGlucHV0LnBhcmVudE5vZGUuaW5zZXJ0QmVmb3JlKGJ0biwgaW5wdXQubmV4dFNpYmxpbmcpO1xuICAvLyBidG7jgpLjgq/jg6rjg4Pjgq/jgZnjgovjgah2YWx1ZeOCkuepuuOBq+OBmeOCi1xuICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBmdW5jdGlvbiAoKSB7XG4gICAgaW5wdXQudmFsdWUgPSAnJztcbiAgICBpbnB1dC5jbGFzc0xpc3QucmVtb3ZlKCctaW5wdXQnKTtcbiAgICAvLyBfcmVtb3ZlRmlsZU5hbWUoaW5wdXQpO1xuICAgIC8vIGJ0buOCkuWJiumZpFxuICAgIGJ0bi5yZW1vdmUoKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIF9pbnNlcnRGaWxlTmFtZSh2YWx1ZSxpbnB1dCkge1xuICAvLyBpbnB1dOOBruWFhOW8n+imgee0oOOCknNwYW7jgafkvZzmiJBcbiAgY29uc3QgZmlsZW5hbWUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKTtcbiAgLy8gYnRu44GrY2xhc3PjgpLku5jkuI5cbiAgZmlsZW5hbWUuY2xhc3NMaXN0LmFkZChcImNfZm9ybS1maWxlbmFtZVwiKTtcbiAgLy8gLy8gYnRu44Gu44OG44Kt44K544OI44KS6Kit5a6aXG4gIC8vIGZpbGVuYW1lLnRleHRDb250ZW50ID0gdmFsdWUuc3BsaXQoXCJcXFxcXCIpLnBvcCgpOyAvLyDjg5XjgqHjgqTjg6vlkI3jga7jgb/jgpLooajnpLpcbiAgLy8gaW5wdXTjga7mrKHjga7lhYTlvJ/opoHntKDjgatidG7jgpLmjL/lhaVcbiAgaW5wdXQucGFyZW50Tm9kZS5pbnNlcnRCZWZvcmUoZmlsZW5hbWUsIGlucHV0Lm5leHRTaWJsaW5nKTtcbn1cblxuZnVuY3Rpb24gX3JlbW92ZUZpbGVOYW1lKGlucHV0KSB7XG4gIC8vIGlucHV044Gu5YWE5byf6KaB57Sg44GuLmNfZm9ybS1maWxlbmFtZeOCkuWPluW+l1xuICBjb25zdCBmaWxlbmFtZSA9IGlucHV0Lm5leHRFbGVtZW50U2libGluZztcbiAgLy8gZmlsZW5hbWXjgYzlrZjlnKjjgZnjgovloLTlkIjjga/liYrpmaRcbiAgaWYgKGZpbGVuYW1lICYmIGZpbGVuYW1lLmNsYXNzTGlzdC5jb250YWlucyhcImNfZm9ybS1maWxlbmFtZVwiKSkge1xuICAgIGZpbGVuYW1lLnJlbW92ZSgpO1xuICB9XG59XG5cblxuLy8gaW5wdXRGaWxlQ2hhbmdl6Zai5pWw44KS5a6f6KGMXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignbG9hZCcsIGZ1bmN0aW9uICgpIHtcbiAgaW5wdXRGaWxlQ2hhbmdlKCk7XG59XG4sIGZhbHNlKTtcbiIsIi8qKlxuICogZ3NhcFxuICovXG5cbi8vIOODl+ODqeOCsOOCpOODs+iqreOBv+i+vOOBv1xuaW1wb3J0IGdzYXAgZnJvbSAnZ3NhcCdcbmltcG9ydCBTY3JvbGxUcmlnZ2VyIGZyb20gJ2dzYXAvU2Nyb2xsVHJpZ2dlcidcbmltcG9ydCBPYnNlcnZlciBmcm9tICdnc2FwL09ic2VydmVyJ1xuaW1wb3J0IEN1c3RvbUVhc2UgZnJvbSAnZ3NhcC9DdXN0b21FYXNlJ1xuaW1wb3J0IEN1c3RvbUJvdW5jZSBmcm9tICdnc2FwL0N1c3RvbUJvdW5jZSdcbmltcG9ydCBtcSBmcm9tICcuL21lZGlhUXVlcnknXG5pbXBvcnQgaW1hZ2VzTG9hZGVkIGZyb20gXCJpbWFnZXNsb2FkZWRcIjtcbmltcG9ydCB7IGdldCB9IGZyb20gJ2pxdWVyeSdcbmdzYXAucmVnaXN0ZXJQbHVnaW4oU2Nyb2xsVHJpZ2dlciwgT2JzZXJ2ZXIsIEN1c3RvbUVhc2UsIEN1c3RvbUJvdW5jZSk7XG5cblxuZnVuY3Rpb24gYW5pbWF0aW9uKCkge1xuICBjb25zdCBjb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcInRvcC1jb250ZW50XCIpO1xuXG4gIC8vIOeUu+WDj+OBruODl+ODquODreODvOODiVxuICBjb25zdCBwcmVsb2FkSW1hZ2VzID0gKCkgPT4ge1xuICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICBpbWFnZXNMb2FkZWQoXG4gICAgICAgIGNvbnRhaW5lci5xdWVyeVNlbGVjdG9yQWxsKFwiaW1nXCIpLFxuICAgICAgICB7IGJhY2tncm91bmQ6IHRydWUgfSxcbiAgICAgICAgcmVzb2x2ZVxuICAgICAgKTtcbiAgICAgIC8vIOacgOS9jjHnp5Ljga/jg63jg7zjg4fjgqPjg7PjgrDjgpLooajnpLpcbiAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICByZXNvbHZlKCk7XG4gICAgICB9LCAxMDAwKTtcbiAgICB9KTtcbiAgfTtcbiAgLy8gbXbjga7nlLvlg4/jgq/jg63jg7zjg7PjgpLov73liqBcbiAgY29uc3QgbXZXcmFwcGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJtdi1iZy13cmFwcGVyXCIpO1xuICBfYWRkTXZJbWdDbG9uZXMobXZXcmFwcGVyKTtcblxuICBjb25zdCB3b3Jrc0JnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJ3b3Jrcy1iZ1wiKTtcbiAgX2FkZE12SW1nQ2xvbmVzKHdvcmtzQmcpO1xuXG4gIHByZWxvYWRJbWFnZXMoKS50aGVuKCgpID0+IHtcbiAgICAvLyDnlLvlg4/oqq3jgb/ovrzjgb/jgYzntYLjgo/jgaPjgZ/jgonjgqLjg4vjg6Hjg7zjgrfjg6fjg7Pplovlp4tcblxuICAgIF9yZW1vdmVMb2FkaW5nKCk7XG5cbiAgICBfbXZJbWdzQm91bmNlSW4oKTtcblxuICAgIF90b3BNdlNjcm9sbEZhZGVPdXQoKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIF9tdkltZ3NCb3VuY2VJbigpe1xuICBjb25zdCBhbmltRmlyc3QgPSBnc2FwLnV0aWxzLnRvQXJyYXkoXCIuanMtYW5pbS1tdi1vcGVuaW5nLWZpcnN0XCIpO1xuICBjb25zdCB0bCA9IGdzYXAudGltZWxpbmUoKTtcblxuICAgdmVydGljYWxMb29wKFwiLmpzLWxvb3BcIiwge1xuICAgICByZXBlYXQ6IC0xLFxuICAgICBzcGVlZDogMC41LFxuICAgfSk7XG5cbiAgIHRsLnRvKFxuICAgICAgYW5pbUZpcnN0LFxuICAgICAge1xuICAgICAgICBzdGFnZ2VyOiB7XG4gICAgICAgICAgZWFjaDogMC4xNSxcbiAgICAgICAgICBvbkNvbXBsZXRlOiBmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgICBnc2FwLnRvKHRoaXMudGFyZ2V0cygpWzBdLmNoaWxkcmVuLCB7XG4gICAgICAgICAgICAgIC8vIOOCr+ODqeOCuSdpcy1tb3ZlJ+OCkuS7mOS4jlxuICAgICAgICAgICAgICBjbGFzc05hbWU6IFwiLW1vdmVcIixcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAgLjZcbiAgICApO1xufVxuZnVuY3Rpb24gX3dvcmtJbWdzQm91bmNlSW4oKSB7XG4gIGNvbnN0IGFuaW1zID0gZ3NhcC51dGlscy50b0FycmF5KFwiLmpzLWFuaW0td29yay1vcGVuaW5nXCIpO1xuICBpZiAoYW5pbXMubGVuZ3RoID09PSAwKSByZXR1cm47XG4gIGNvbnN0IHRsID0gZ3NhcC50aW1lbGluZSgpO1xuXG4gIC8vIHN0YWdnZXLjgafjgq/jg6njgrknLW1vdmUn44KS6aCG55Wq44Gr5LuY5LiOXG4gIHRsLnRvKGFuaW1zLCB7XG4gICAgc3RhZ2dlcjoge1xuICAgICAgZWFjaDogMC4zLFxuICAgICAgb25Db21wbGV0ZTogZnVuY3Rpb24gKCkge1xuICAgICAgICBnc2FwLnRvKHRoaXMudGFyZ2V0cygpWzBdLmNoaWxkcmVuLCB7XG4gICAgICAgICAgLy8g44Kv44Op44K5J2lzLW1vdmUn44KS5LuY5LiOXG4gICAgICAgICAgY2xhc3NOYW1lOiBcIi1tb3ZlXCIsXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9LFxuICB9KVxuICAgIC50byhcbiAgICAgIGFuaW1zLFxuICAgICAge1xuICAgICAgICAvLyDlrozkuoblvozjgatfd29ya3NJbWdzU2xpZGVUb1RvcOOCkuWun+ihjFxuICAgICAgICAvLyBvbkNvbXBsZXRlOiBfd29ya3NJbWdzU2xpZGVUb1RvcCxcbiAgICAgIH0sXG4gICAgICAwLjVcbiAgICApO1xufVxuXG5mdW5jdGlvbiBvcGVuaW5nQW5pbWF0aW9uKCkge1xuICAvLyAuanMtb3BlbmluZy1hbmlt44KS5YWo44Gm5Y+W5b6XXG4gIGNvbnN0IG9wZW5pbmdBbmltcyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCIuanMtb3BlbmluZy1hbmltXCIpO1xuICBpZiAob3BlbmluZ0FuaW1zLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG5cblxuXG4gIC8vIOeUu+WDj+OBruODl+ODquODreODvOODiVxuICBjb25zdCBwcmVsb2FkSW1hZ2VzID0gKCkgPT4ge1xuICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgICBpbWFnZXNMb2FkZWQoXG4gICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJpbWdcIiksXG4gICAgICAgIHsgYmFja2dyb3VuZDogdHJ1ZSB9LFxuICAgICAgICByZXNvbHZlXG4gICAgICApO1xuICAgIH0pO1xuICB9O1xuICBwcmVsb2FkSW1hZ2VzKCkudGhlbigoKSA9PiB7XG4gICAgX3JlbW92ZUxvYWRpbmcoKTtcbiAgICAvLyDjgqLjg4vjg6Hjg7zjgrfjg6fjg7Pplovlp4tcbiAgICBjb25zdCBhbmltcyA9IGdzYXAudXRpbHMudG9BcnJheShcIi5qcy1vcGVuaW5nLWFuaW1cIik7XG5cblxuXG4gICAgLy9DcmVhdGUgYSBjdXN0b20gYm91bmNlIGVhc2U6XG4gICAgLy8gQ3VzdG9tQm91bmNlLmNyZWF0ZShcIm15Qm91bmNlXCIsIHtcbiAgICAvLyAgIHN0cmVuZ3RoOiAwLjcsXG4gICAgLy8gICBzcXVhc2g6IDEsXG4gICAgLy8gICBzcXVhc2hJRDogXCJteUJvdW5jZS1zcXVhc2hcIixcbiAgICAvLyB9KTtcblxuICAgIC8vIHN0YWdnZXLjgafjgq/jg6njgrknLW1vdmUn44KS6aCG55Wq44Gr5LuY5LiOXG4gICAgZ3NhcC50byhhbmltcywge1xuICAgICAgLy8geTogMCxcbiAgICAgIC8vIHNjYWxlOiAxLFxuICAgICAgZHVyYXRpb246IDAuNSxcbiAgICAgIGVhc2U6IFwiYm91bmNlLmluXCIsXG4gICAgICBzdGFnZ2VyOiB7XG4gICAgICAgIGVhY2g6IDAuMTUsXG4gICAgICAgIG9uQ29tcGxldGU6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgICBnc2FwLnRvKHRoaXMudGFyZ2V0cygpWzBdLmNoaWxkcmVuLCB7XG4gICAgICAgICAgICAvLyDjgq/jg6njgrknaXMtbW92ZSfjgpLku5jkuI5cbiAgICAgICAgICAgIGNsYXNzTmFtZTogXCItbW92ZVwiLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIF9yZW1vdmVMb2FkaW5nKCl7XG4gIC8vIOeUu+WDj+iqreOBv+i+vOOBv+OBjOe1guOCj+OBo+OBn+OCiSNsb2FkaW5n44KS6Z2e6KGo56S6XG4gIGNvbnN0IGxvYWRpbmcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImxvYWRpbmdcIik7XG4gIGlmIChsb2FkaW5nKSB7XG4gICAgY29uc29sZS5sb2cobG9hZGluZyk7XG4gICAgZ3NhcC50byhsb2FkaW5nLCB7XG4gICAgICBvcGFjaXR5OiAwLFxuICAgICAgZHVyYXRpb246IDAuNSxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgbG9hZGluZy5zdHlsZS5kaXNwbGF5ID0gXCJub25lXCI7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG59XG5cblxuZnVuY3Rpb24gX3RvcE12U2Nyb2xsRmFkZU91dCgpIHtcbiAgY29uc3Qgc2VjdGlvbiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIucF90b3BfbXZcIik7XG4gIGlmICghc2VjdGlvbikgcmV0dXJuO1xuICBjb25zdCB0bHNlYyA9IGdzYXAudGltZWxpbmUoe1xuICAgIHNjcm9sbFRyaWdnZXI6IHtcbiAgICAgIHRyaWdnZXI6IHNlY3Rpb24sXG4gICAgICBzdGFydDogXCJ0b3AgdG9wXCIsXG4gICAgICBlbmQ6IFwiYm90dG9tIGJvdHRvbVwiLFxuXG4gICAgICBvbkVudGVyOiAoKSA9PiB7XG4gICAgICAgIHNlY3Rpb24uY2xhc3NMaXN0LmFkZChcImlzLXNjcm9sbGVkXCIpO1xuICAgICAgfSxcbiAgICAgIG9uTGVhdmVCYWNrOiAoKSA9PiB7XG4gICAgICAgIHNlY3Rpb24uY2xhc3NMaXN0LnJlbW92ZShcImlzLXNjcm9sbGVkXCIpO1xuICAgICAgfSxcbiAgICB9XG4gIH0pO1xufVxuXG5cblxuZnVuY3Rpb24gZm5jX3Njcm9sbEluV29ya3MoKSB7XG4gIGNvbnN0IHNlY3Rpb24gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLnBfdG9wX3dvcmtzXCIpO1xuICBpZiAoIXNlY3Rpb24pIHJldHVybjtcblxuICBsZXQgZmxnID0gZmFsc2U7XG5cbiAgY29uc3QgdGxzZWMgPSBnc2FwLnRpbWVsaW5lKHtcbiAgICBzY3JvbGxUcmlnZ2VyOiB7XG4gICAgICB0cmlnZ2VyOiBzZWN0aW9uLFxuICAgICAgc3RhcnQ6IFwidG9wIHRvcFwiLFxuICAgICAgZW5kOiBcImJvdHRvbSBib3R0b21cIixcbiAgICAgIC8vIG1hcmtlcnM6IHRydWUsXG5cbiAgICAgIG9uRW50ZXI6ICgpID0+IHtcbiAgICAgICAgLy8gM+enkuW+jOOBq+S4i+iomOOBruWHpueQhuOCkuWun+ihjFxuXG4gICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuXG4gICAgICAgIHNlY3Rpb24uY2xhc3NMaXN0LmFkZChcImlzLXNjcm9sbGVkXCIpO1xuICAgICAgICBzZWN0aW9uLnN0eWxlLnBvaW50ZXJFdmVudHMgPSBcImF1dG9cIjtcblxuICAgICAgICBjb25zdCB0YXJnZXRzID0gZ3NhcC51dGlscy50b0FycmF5KFwiLmpzLWFuaW0td29ya3NcIik7XG4gICAgICAgIHRhcmdldHMuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgICAgICBpZiAoIWVsKSByZXR1cm47XG5cbiAgICAgICAgICBpZiAoZWwuY2xhc3NMaXN0LmNvbnRhaW5zKFwianMtbGV0dGVyc2ZhZGVJblVwXCIpKSB7XG4gICAgICAgICAgICAvL2Vs44Gu5Lit44Guc3BhbuOCkuWFqOOBpuWPluW+l1xuICAgICAgICAgICAgY29uc3Qgc3BhbnMgPSBnc2FwLnV0aWxzLnRvQXJyYXkoZWwucXVlcnlTZWxlY3RvckFsbChcIi5sZXR0ZXJcIikpO1xuICAgICAgICAgICAgX2xldHRlcnNTbGlkZUluVXAoc3BhbnMpO1xuXG4gICAgICAgICAgICBpZiAoZmxnKSByZXR1cm47XG4gICAgICAgICAgICBfd29ya0ltZ3NCb3VuY2VJbigpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBnc2FwLnRvKGVsLCB7XG4gICAgICAgICAgICAgIGRlbGF5OiAoKSA9PiAxICogZWwuZGF0YXNldC5kZWxheSxcbiAgICAgICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAgICAgICAgIGVsLmNsYXNzTGlzdC5hZGQoXCItbW92ZVwiKTtcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cblxuICAgICAgICB9KTtcblxuICAgICAgICBmbGcgPSB0cnVlO1xuXG4gICAgICB9LCAzMDApO1xuICAgICAgfSxcbiAgICAgIG9uTGVhdmVCYWNrOiAoKSA9PiB7XG4gICAgICAgIHNlY3Rpb24uY2xhc3NMaXN0LnJlbW92ZShcImlzLXNjcm9sbGVkXCIpO1xuICAgICAgICBzZWN0aW9uLnN0eWxlLnBvaW50ZXJFdmVudHMgPSBcIm5vbmVcIjtcblxuICAgICAgICBjb25zdCB0YXJnZXRzID0gZ3NhcC51dGlscy50b0FycmF5KFwiLmpzLWFuaW0td29ya3NcIik7XG4gICAgICAgIHRhcmdldHMuZm9yRWFjaCgoZWwpID0+IHtcbiAgICAgICAgICBpZiAoIWVsKSByZXR1cm47XG4gICAgICAgICAgZWwuY2xhc3NMaXN0LnJlbW92ZShcIi1tb3ZlXCIpO1xuICAgICAgICAgIGlmIChlbC5jbGFzc0xpc3QuY29udGFpbnMoXCJqcy1sZXR0ZXJzZmFkZUluVXBcIikpIHtcbiAgICAgICAgICAgIC8vZWzjga7kuK3jga5zcGFu44KS5YWo44Gm5Y+W5b6XXG4gICAgICAgICAgICBjb25zdCBzcGFucyA9IGdzYXAudXRpbHMudG9BcnJheShlbC5xdWVyeVNlbGVjdG9yQWxsKFwiLmxldHRlclwiKSk7XG4gICAgICAgICAgICAvLyBzcGFuc+OBruOCpOODs+ODqeOCpOODs+OCueOCv+OCpOODq+OCkuWJiumZpFxuICAgICAgICAgICAgZ3NhcC5zZXQoc3BhbnMsIHsgY2xlYXJQcm9wczogXCJhbGxcIiB9KTtcbiAgICAgICAgICAgIGdzYXAuc2V0KHNwYW5zLCB7IHk6IFwiMjAwJVwiIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9LFxuICAgIH1cbiAgfSk7XG5cbn1cblxuZnVuY3Rpb24gZm5jX2ZhZGVJbkFkZENsYXNzKCkge1xuICBsZXQgZWxlbWVudHMgPSBnc2FwLnV0aWxzLnRvQXJyYXkoXCIuanMtYW5pbS1hZGRDbGFzc1wiKTtcbiAgaWYgKGVsZW1lbnRzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICBlbGVtZW50cy5mb3JFYWNoKChlbCkgPT4ge1xuICAgIGNvbnN0IGRlbGF5ID0gZWwuZGF0YXNldC5kZWxheSA/IGVsLmRhdGFzZXQuZGVsYXkgOiAwO1xuICAgIGNvbnN0IGR1cmF0aW9uID0gZWwuZGF0YXNldC5kdXJhdGlvbiA/IGVsLmRhdGFzZXQuZHVyYXRpb24gOiAwLjg7XG4gICAgY29uc3QgZGVsYXlUaW1lID0gMDtcbiAgICBnc2FwLnRvKGVsLCB7XG4gICAgICBkdXJhdGlvbjogZHVyYXRpb24sXG4gICAgICBkZWxheTogZGVsYXlUaW1lICsgZGVsYXksXG4gICAgICBzY3JvbGxUcmlnZ2VyOiB7XG4gICAgICAgIHRyaWdnZXI6IGVsLFxuICAgICAgICBzdGFydDogXCJ0b3AgODUlXCIsXG4gICAgICAgIG9uY2U6IHRydWUsXG4gICAgICAgIG9uRW50ZXI6ICgpID0+IHtcbiAgICAgICAgICBlbC5jbGFzc0xpc3QuYWRkKFwiaXMtYWN0aXZlXCIpO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9KTtcbiAgfSk7XG59XG5cblxuXG5mdW5jdGlvbiBmbmNfdG9wSG9yaXpvbnRhbFNjcm9sbCgpIHtcblxuICBpZiAobXEubWF0Y2hNZWRpYShcInBjXCIpLm1hdGNoZXMpIHtcbiAgICBjb25zdCBuZXh0U2VjID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5wX3RvcF90b3BpY3NcIik7XG4gICAgY29uc3QgaG9yaXpvbnRhbFdyYXBwZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImhvcml6b250YWwtd3JhcHBlclwiKTtcbiAgICBjb25zdCBob3Jpem9udGFsQ29udGFpbmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJob3Jpem9udGFsLWNvbnRhaW5lclwiKTtcbiAgICAvLyBob3Jpem9udGFsQ29udGFpbmVy44GM44Gq44GR44KM44Gw57WC5LqGXG4gICAgaWYgKCFob3Jpem9udGFsQ29udGFpbmVyKSByZXR1cm47XG4gICAgY29uc3QgaG9yaXpvbnRhbENvbnRhaW5lcldpZHRoID0gaG9yaXpvbnRhbENvbnRhaW5lci5vZmZzZXRXaWR0aDtcbiAgICBjb25zdCB3aW5kb3dXaWR0aCA9IHdpbmRvdy5pbm5lcldpZHRoO1xuXG4gICAgZ3NhcC5zZXQoaG9yaXpvbnRhbENvbnRhaW5lciwgeyB4OiAwIH0pO1xuICAgIC8vIHNlY+OBruODnuODvOOCuOODs3RvcOOCkuioreWumlxuICAgIG5leHRTZWMuc3R5bGUubWFyZ2luVG9wID0gYGNhbGMoJHtob3Jpem9udGFsQ29udGFpbmVyV2lkdGggKiAyfXB4ICsgNXZ3KWA7XG5cbiAgICBsZXQgdGwgPSBnc2FwLnRpbWVsaW5lKHtcbiAgICAgIHNjcm9sbFRyaWdnZXI6IHtcbiAgICAgICAgdHJpZ2dlcjogaG9yaXpvbnRhbFdyYXBwZXIsXG4gICAgICAgIC8vIGhvcml6b250YWw6IHRydWUsXG4gICAgICAgIHBpbjogdHJ1ZSxcbiAgICAgICAgcGluU3BhY2luZzogZmFsc2UsXG4gICAgICAgIC8vIGVhc2U6IFwibm9uZVwiLFxuICAgICAgICAvLyBhbnRpY2lwYXRlUGluOiAxLFxuICAgICAgICBzdGFydDogXCJjZW50ZXIgY2VudGVyXCIsXG4gICAgICAgIGVuZDogKCkgPT4gYCs9JHtob3Jpem9udGFsQ29udGFpbmVyV2lkdGggKiAyfWAsXG4gICAgICAgIC8vIG1hcmtlcnM6IHRydWUsXG4gICAgICAgIHNjcnViOiAxLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRsLnRvKGhvcml6b250YWxDb250YWluZXIsIHtcbiAgICAgIHg6IDAsXG4gICAgICBkdXJhdGlvbjogMCxcbiAgICAgIGVhc2U6IFwibm9uZVwiLFxuICAgIH0pXG4gICAgICAudG8oaG9yaXpvbnRhbENvbnRhaW5lciwge1xuICAgICAgICB4OiAtaG9yaXpvbnRhbENvbnRhaW5lcldpZHRoICsgd2luZG93V2lkdGgsXG4gICAgICAgIGR1cmF0aW9uOiAxLFxuICAgICAgICBlYXNlOiBcIm5vbmVcIixcbiAgICAgIH0pXG4gICAgICAudG8oaG9yaXpvbnRhbENvbnRhaW5lciwge1xuICAgICAgICB4OiAtaG9yaXpvbnRhbENvbnRhaW5lcldpZHRoICsgd2luZG93V2lkdGgsXG4gICAgICAgIGR1cmF0aW9uOiAwLjIsXG4gICAgICAgIGVhc2U6IFwibm9uZVwiLFxuICAgICAgfSk7XG5cbiAgICBjb25zdCBlbGVtZW50cyA9IGdzYXAudXRpbHMudG9BcnJheShcIi5qcy1hbmltLWhvcml6b250YWwtbW92ZVwiKTtcblxuICAgIGVsZW1lbnRzLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICBjb25zdCBkZWxheVRpbWUgPSBlbC5kYXRhc2V0LmRlbGF5ID8gZWwuZGF0YXNldC5kZWxheSA6IDA7XG4gICAgICBnc2FwLnRvKGVsLCB7XG4gICAgICAgIHNjcm9sbFRyaWdnZXI6IHtcbiAgICAgICAgICB0cmlnZ2VyOiBlbCxcbiAgICAgICAgICBjb250YWluZXJBbmltYXRpb246IHRsLFxuICAgICAgICAgIHN0YXJ0OiBcImxlZnQgOTAlXCIsXG4gICAgICAgICAgZGVsYXk6IGRlbGF5VGltZSxcbiAgICAgICAgICBvbkVudGVyOiAoKSA9PiB7XG4gICAgICAgICAgICBlbC5jbGFzc0xpc3QuYWRkKFwiLW1vdmVcIik7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9IGVsc2Uge1xuICAgICAgIGNvbnN0IGVsZW1lbnRzID0gZ3NhcC51dGlscy50b0FycmF5KFwiLmpzLWFuaW0taG9yaXpvbnRhbC1tb3ZlXCIpO1xuICAgIC8vIHNw44Gu5pmC44Gu5Yem55CGXG4gICAgICAvLyDpgJrluLjjga7jgrnjgq/jg63jg7zjg6vjgqLjg4vjg6Hjg7zjgrfjg6fjg7NcbiAgICAgIGVsZW1lbnRzLmZvckVhY2goKGVsKSA9PiB7XG4gICAgICAgIGNvbnN0IGRlbGF5VGltZSA9IGVsLmRhdGFzZXQuZGVsYXkgPyBlbC5kYXRhc2V0LmRlbGF5IDogMDtcbiAgICAgICAgZ3NhcC50byhlbCwge1xuICAgICAgICAgIHNjcm9sbFRyaWdnZXI6IHtcbiAgICAgICAgICAgIHRyaWdnZXI6IGVsLFxuICAgICAgICAgICAgc3RhcnQ6IFwidG9wIDg1JVwiLFxuICAgICAgICAgICAgb25jZTogdHJ1ZSxcbiAgICAgICAgICAgIG9uRW50ZXI6ICgpID0+IHtcbiAgICAgICAgICAgICAgZWwuY2xhc3NMaXN0LmFkZChcIi1tb3ZlXCIpO1xuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuXG4gIH1cblxuICAvLyBsZXQgdyA9IHdpbmRvdy5pbm5lcldpZHRoO1xuICAvLyBjb25zdCByZXNpemVFdmVudCA9ICgpID0+IHtcbiAgLy8gICBpZiAodyA9PT0gd2luZG93LmlubmVyV2lkdGgpIHJldHVybjtcbiAgLy8gICB3ID0gd2luZG93LmlubmVyV2lkdGg7XG4gIC8vICBsb2NhdGlvbi5yZWxvYWQoKTtcbiAgLy8gfTtcbiAgLy8gLy8g44Oq44K144Kk44K644Kk44OZ44Oz44OI44KS55m76YyyXG5cbiAgLy8gd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXCJyZXNpemVcIiwgcmVzaXplRXZlbnQpO1xuXG59O1xuXG5cblxuXG5cbi8vIGZ1bmN0aW9uIGZuY19oZWFkZXJTY3JvbGwoKSB7XG4vLyAgIGNvbnN0IEJPRFkgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCdib2R5Jylcbi8vICAgU2Nyb2xsVHJpZ2dlci5jcmVhdGUoe1xuLy8gICAgIHN0YXJ0OiBcInRvcCAtMVwiLFxuLy8gICAgIHRvZ2dsZUNsYXNzOiB7XG4vLyAgICAgICBjbGFzc05hbWU6IFwiaXMtc2Nyb2xsZWRcIixcbi8vICAgICAgIHRhcmdldHM6IEJPRFlcbi8vICAgICB9LFxuLy8gICB9KTtcbi8vIH1cblxuZnVuY3Rpb24gZm5jX2FkZENsYXNzVG9TaWRlKCl7XG4gIC8vIC5sX3NpZGUg44KS5Y+W5b6XXG4gIGNvbnN0IFNJREUgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcubF9zaWRlJylcbiAgY29uc3QgQk9EWSA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJ2JvZHknKVxuICAvLyBzaWRl44GM44Gq44GR44KM44Gw57WC5LqGXG4gIGlmICghU0lERSkgcmV0dXJuXG4gIFNjcm9sbFRyaWdnZXIuY3JlYXRlKHtcbiAgICB0cmlnZ2VyOiBCT0RZLFxuICAgIHN0YXJ0OiAoKSA9PiAndG9wIC09JyArICh3aW5kb3cuaW5uZXJIZWlnaHQgKiAwLjUpLFxuICAgIHRvZ2dsZUNsYXNzOiB7XG4gICAgICBjbGFzc05hbWU6IFwiaXMtc2Nyb2xsZWRcIixcbiAgICAgIHRhcmdldHM6IFNJREVcbiAgICB9LFxuICB9KTtcbn1cblxuXG5cbmZ1bmN0aW9uIGZuY19yZWZsZXNoKCkge1xuICAgIGNvbnN0IE1BVENIX01FRElBID0gbXEubWF0Y2hNZWRpYShcInBjXCIpO1xuICAgIE1BVENIX01FRElBLmFkZExpc3RlbmVyKHJlZmxlc2gpO1xufVxuXG5mdW5jdGlvbiByZWZsZXNoKCl7XG4gIC8vIOODluODqeOCpuOCtuOCkuabtOaWsOOBmeOCi1xuICBsb2NhdGlvbi5yZWxvYWQoKTtcbn1cblxuXG5cblxuZnVuY3Rpb24gZm5jX3Njcm9sbEFuaW1hdGlvbigpIHtcbiAgY29uc3QgZWxlbWVudHMgPSBnc2FwLnV0aWxzLnRvQXJyYXkoXG4gICAgXCIuanMtYW5pbS1mYWRlSW5VcCwuanMtYW5pbS1mYWRlSW5VcDIsLmpzLWFuaW0tc3Ryb2tlXCJcbiAgKTtcblxuICBlbGVtZW50cy5mb3JFYWNoKChlbCkgPT4ge1xuICAgIGNvbnN0IGRlbGF5VGltZSA9IGVsLmRhdGFzZXQuZGVsYXkgPyBlbC5kYXRhc2V0LmRlbGF5IDogMFxuICAgIGdzYXAudG8oZWwsIHtcbiAgICAgIHNjcm9sbFRyaWdnZXI6IHtcbiAgICAgICAgdHJpZ2dlcjogZWwsXG4gICAgICAgIHN0YXJ0OiAndG9wIDc1JScsXG4gICAgICAgIGRlbGF5OiBkZWxheVRpbWUsXG4gICAgICAgIG9uRW50ZXI6ICgpID0+IHtcbiAgICAgICAgICBlbC5jbGFzc0xpc3QuYWRkKCctbW92ZWQnKVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSlcbiAgfSlcbn1cblxuXG5mdW5jdGlvbiBmbmNfc2xpZGVJbkNpcmNsZSgpIHtcbiAgY29uc3QgY2lyY2xlcyA9IGdzYXAudXRpbHMudG9BcnJheShcIi5wX3NlcnZpY2VfbGlzdF9jaXJjbGVcIik7XG4gIC8vIGNpcmNsZXPjgYzjgarjgZHjgozjgbDntYLkuoZcbiAgaWYgKGNpcmNsZXMubGVuZ3RoID09PSAwKSByZXR1cm47XG4gIC8vIOOCueOCr+ODreODvOODq+OBmeOCi+OBqOOBjeOBq2NpcmNsZXPjgpLkuIDjgaTjgZrjgaTlh6bnkIZcbiAgY2lyY2xlcy5mb3JFYWNoKChjaXJjbGUpID0+IHtcbiAgICBnc2FwLmZyb20oY2lyY2xlLCB7XG4gICAgICBzY3JvbGxUcmlnZ2VyOiB7XG4gICAgICAgIHRyaWdnZXI6IGNpcmNsZSxcbiAgICAgICAgc3RhcnQ6ICd0b3AgNzUlJyxcbiAgICAgICAgb25FbnRlcjogKCkgPT4ge1xuICAgICAgICAgIGNpcmNsZS5jbGFzc0xpc3QuYWRkKCctbW92ZWQnKVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfSlcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGxvb3BUaWNrZXIoKSB7XG4gIGNvbnN0IHRpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibG9vcC10aWNrZXJcIik7XG4gIC8vIHRpY2tlcuOBjOOBquOBkeOCjOOBsOe1guS6hlxuICBpZiAoIXRpY2tlcikgcmV0dXJuO1xuXG4gIC8vIHRpY2tlcuOCkuikh+ijveOBl+OBpnRpY2tlcuOBrm5leHTjgavov73liqBcbiAgY29uc3QgY2xvbmUgPSB0aWNrZXIuY2xvbmVOb2RlKHRydWUpO1xuICAvLyBjbG9uZeOBrmlk44KS5YmK6ZmkXG4gIGNsb25lLnJlbW92ZUF0dHJpYnV0ZShcImlkXCIpO1xuICB0aWNrZXIuaW5zZXJ0QWRqYWNlbnRFbGVtZW50KFwiYWZ0ZXJlbmRcIiwgY2xvbmUpO1xuXG4gIC8vIHRpY2tlcnModGlja2Vy44GoY2xvbmUp44KS5Y+W5b6XXG4gIGNvbnN0IHRpY2tlcnMgPSBnc2FwLnV0aWxzLnRvQXJyYXkoXCIuanMtbG9vcC10aWNrZXJcIik7XG5cbiAgdGlja2Vycy5mb3JFYWNoKCh0aWNrZXIpID0+IHtcbiAgICBob3Jpem9udGFsTG9vcCh0aWNrZXIsIHtcbiAgICAgIHJlcGVhdDogLTEsXG4gICAgICBzcGVlZDogMC41LFxuICAgIH0pO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gX2FkZE12SW1nQ2xvbmVzKGVsbSkge1xuICAvLyBlbG3jgYzjgarjgZHjgozjgbDntYLkuoZcbiAgaWYgKCFlbG0pIHJldHVybjtcblxuICAvLyBlbG3jga7lrZDopoHntKAuanMtbG9vcOOCkuWPluW+l1xuICBjb25zdCBsb29wID0gZWxtLnF1ZXJ5U2VsZWN0b3IoXCIuanMtbG9vcFwiKTtcbiAgaWYgKCFsb29wKSByZXR1cm47XG5cbiAgLy8gbG9vcOOCkuikh+ijveOBl+OBpmxvb3Djga5uZXh044Gr6L+95YqgXG4gIGNvbnN0IGNsb25lID0gbG9vcC5jbG9uZU5vZGUodHJ1ZSk7XG4gIC8vIGNsb25l44GuaWTjgpLliYrpmaRcbiAgY2xvbmUucmVtb3ZlQXR0cmlidXRlKFwiaWRcIik7XG5cbiAgLy8gMuWbnui/veWKoOOBmeOCi1xuICBsb29wLmluc2VydEFkamFjZW50RWxlbWVudChcImFmdGVyZW5kXCIsIGNsb25lKTtcbiAgbG9vcC5pbnNlcnRBZGphY2VudEVsZW1lbnQoXCJhZnRlcmVuZFwiLCBjbG9uZS5jbG9uZU5vZGUodHJ1ZSkpO1xuXG59XG5cblxuXG5mdW5jdGlvbiBob3Jpem9udGFsTG9vcChpdGVtcywgY29uZmlnKSB7XG4gIGl0ZW1zID0gZ3NhcC51dGlscy50b0FycmF5KGl0ZW1zKTtcbiAgY29uZmlnID0gY29uZmlnIHx8IHt9O1xuICBsZXQgdGwgPSBnc2FwLnRpbWVsaW5lKHtcbiAgICAgIHJlcGVhdDogY29uZmlnLnJlcGVhdCxcbiAgICAgIHBhdXNlZDogY29uZmlnLnBhdXNlZCxcbiAgICAgIGRlZmF1bHRzOiB7IGVhc2U6IFwibm9uZVwiIH0sXG4gICAgICBvblJldmVyc2VDb21wbGV0ZTogKCkgPT4gdGwudG90YWxUaW1lKHRsLnJhd1RpbWUoKSArIHRsLmR1cmF0aW9uKCkgKiAxMDApLFxuICAgIH0pLFxuICAgIGxlbmd0aCA9IGl0ZW1zLmxlbmd0aCxcbiAgICBzdGFydFggPSBpdGVtc1swXS5vZmZzZXRMZWZ0LFxuICAgIHRpbWVzID0gW10sXG4gICAgd2lkdGhzID0gW10sXG4gICAgeFBlcmNlbnRzID0gW10sXG4gICAgY3VySW5kZXggPSAwLFxuICAgIHBpeGVsc1BlclNlY29uZCA9IChjb25maWcuc3BlZWQgfHwgMSkgKiAxMDAsXG4gICAgc25hcCA9IGNvbmZpZy5zbmFwID09PSBmYWxzZSA/ICh2KSA9PiB2IDogZ3NhcC51dGlscy5zbmFwKGNvbmZpZy5zbmFwIHx8IDEpLCAvLyBzb21lIGJyb3dzZXJzIHNoaWZ0IGJ5IGEgcGl4ZWwgdG8gYWNjb21tb2RhdGUgZmxleCBsYXlvdXRzLCBzbyBmb3IgZXhhbXBsZSBpZiB3aWR0aCBpcyAyMCUgdGhlIGZpcnN0IGVsZW1lbnQncyB3aWR0aCBtaWdodCBiZSAyNDJweCwgYW5kIHRoZSBuZXh0IDI0M3B4LCBhbHRlcm5hdGluZyBiYWNrIGFuZCBmb3J0aC4gU28gd2Ugc25hcCB0byA1IHBlcmNlbnRhZ2UgcG9pbnRzIHRvIG1ha2UgdGhpbmdzIGxvb2sgbW9yZSBuYXR1cmFsXG4gICAgdG90YWxXaWR0aCxcbiAgICBjdXJYLFxuICAgIGRpc3RhbmNlVG9TdGFydCxcbiAgICBkaXN0YW5jZVRvTG9vcCxcbiAgICBpdGVtLFxuICAgIGk7XG4gIGdzYXAuc2V0KGl0ZW1zLCB7XG4gICAgLy8gY29udmVydCBcInhcIiB0byBcInhQZXJjZW50XCIgdG8gbWFrZSB0aGluZ3MgcmVzcG9uc2l2ZSwgYW5kIHBvcHVsYXRlIHRoZSB3aWR0aHMveFBlcmNlbnRzIEFycmF5cyB0byBtYWtlIGxvb2t1cHMgZmFzdGVyLlxuICAgIHhQZXJjZW50OiAoaSwgZWwpID0+IHtcbiAgICAgIGxldCB3ID0gKHdpZHRoc1tpXSA9IHBhcnNlRmxvYXQoZ3NhcC5nZXRQcm9wZXJ0eShlbCwgXCJ3aWR0aFwiLCBcInB4XCIpKSk7XG4gICAgICB4UGVyY2VudHNbaV0gPSBzbmFwKFxuICAgICAgICAocGFyc2VGbG9hdChnc2FwLmdldFByb3BlcnR5KGVsLCBcInhcIiwgXCJweFwiKSkgLyB3KSAqIDEwMCArXG4gICAgICAgICAgZ3NhcC5nZXRQcm9wZXJ0eShlbCwgXCJ4UGVyY2VudFwiKVxuICAgICAgKTtcbiAgICAgIHJldHVybiB4UGVyY2VudHNbaV07XG4gICAgfSxcbiAgfSk7XG4gIGdzYXAuc2V0KGl0ZW1zLCB7IHg6IDAgfSk7XG4gIHRvdGFsV2lkdGggPVxuICAgIGl0ZW1zW2xlbmd0aCAtIDFdLm9mZnNldExlZnQgK1xuICAgICh4UGVyY2VudHNbbGVuZ3RoIC0gMV0gLyAxMDApICogd2lkdGhzW2xlbmd0aCAtIDFdIC1cbiAgICBzdGFydFggK1xuICAgIGl0ZW1zW2xlbmd0aCAtIDFdLm9mZnNldFdpZHRoICpcbiAgICAgIGdzYXAuZ2V0UHJvcGVydHkoaXRlbXNbbGVuZ3RoIC0gMV0sIFwic2NhbGVYXCIpICtcbiAgICAocGFyc2VGbG9hdChjb25maWcucGFkZGluZ1JpZ2h0KSB8fCAwKTtcbiAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgaXRlbSA9IGl0ZW1zW2ldO1xuICAgIGN1clggPSAoeFBlcmNlbnRzW2ldIC8gMTAwKSAqIHdpZHRoc1tpXTtcbiAgICBkaXN0YW5jZVRvU3RhcnQgPSBpdGVtLm9mZnNldExlZnQgKyBjdXJYIC0gc3RhcnRYO1xuICAgIGRpc3RhbmNlVG9Mb29wID1cbiAgICAgIGRpc3RhbmNlVG9TdGFydCArIHdpZHRoc1tpXSAqIGdzYXAuZ2V0UHJvcGVydHkoaXRlbSwgXCJzY2FsZVhcIik7XG4gICAgdGwudG8oXG4gICAgICBpdGVtLFxuICAgICAge1xuICAgICAgICB4UGVyY2VudDogc25hcCgoKGN1clggLSBkaXN0YW5jZVRvTG9vcCkgLyB3aWR0aHNbaV0pICogMTAwKSxcbiAgICAgICAgZHVyYXRpb246IGRpc3RhbmNlVG9Mb29wIC8gcGl4ZWxzUGVyU2Vjb25kLFxuICAgICAgfSxcbiAgICAgIDBcbiAgICApXG4gICAgICAuZnJvbVRvKFxuICAgICAgICBpdGVtLFxuICAgICAgICB7XG4gICAgICAgICAgeFBlcmNlbnQ6IHNuYXAoXG4gICAgICAgICAgICAoKGN1clggLSBkaXN0YW5jZVRvTG9vcCArIHRvdGFsV2lkdGgpIC8gd2lkdGhzW2ldKSAqIDEwMFxuICAgICAgICAgICksXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICB4UGVyY2VudDogeFBlcmNlbnRzW2ldLFxuICAgICAgICAgIGR1cmF0aW9uOlxuICAgICAgICAgICAgKGN1clggLSBkaXN0YW5jZVRvTG9vcCArIHRvdGFsV2lkdGggLSBjdXJYKSAvIHBpeGVsc1BlclNlY29uZCxcbiAgICAgICAgICBpbW1lZGlhdGVSZW5kZXI6IGZhbHNlLFxuICAgICAgICB9LFxuICAgICAgICBkaXN0YW5jZVRvTG9vcCAvIHBpeGVsc1BlclNlY29uZFxuICAgICAgKVxuICAgICAgLmFkZChcImxhYmVsXCIgKyBpLCBkaXN0YW5jZVRvU3RhcnQgLyBwaXhlbHNQZXJTZWNvbmQpO1xuICAgIHRpbWVzW2ldID0gZGlzdGFuY2VUb1N0YXJ0IC8gcGl4ZWxzUGVyU2Vjb25kO1xuICB9XG5cbiAgcmV0dXJuIHRsO1xufVxuXG5mdW5jdGlvbiB2ZXJ0aWNhbExvb3AoaXRlbXMsIGNvbmZpZyl7XG4gIC8vIHZlcnRpY2FsTG9vcOOBr2hvcml6b250YWxMb29w44KS57im5pa55ZCR44Gr44GX44Gf44KC44GuXG4gIGl0ZW1zID0gZ3NhcC51dGlscy50b0FycmF5KGl0ZW1zKTtcbiAgY29uZmlnID0gY29uZmlnIHx8IHt9O1xuICBsZXQgdGwgPSBnc2FwLnRpbWVsaW5lKHtcbiAgICAgIHJlcGVhdDogY29uZmlnLnJlcGVhdCxcbiAgICAgIHBhdXNlZDogY29uZmlnLnBhdXNlZCxcbiAgICAgIGRlZmF1bHRzOiB7IGVhc2U6IFwibm9uZVwiIH0sXG4gICAgICBvblJldmVyc2VDb21wbGV0ZTogKCkgPT4gdGwudG90YWxUaW1lKHRsLnJhd1RpbWUoKSArIHRsLmR1cmF0aW9uKCkgKiAxMDApLFxuICAgIH0pLFxuICAgIGxlbmd0aCA9IGl0ZW1zLmxlbmd0aCxcbiAgICBzdGFydFkgPSBpdGVtc1swXS5vZmZzZXRUb3AsXG4gICAgdGltZXMgPSBbXSxcbiAgICBoZWlnaHRzID0gW10sXG4gICAgeVBlcmNlbnRzID0gW10sXG4gICAgcGl4ZWxzUGVyU2Vjb25kID0gKGNvbmZpZy5zcGVlZCB8fCAxKSAqIDEwMCxcbiAgICBzbmFwID0gY29uZmlnLnNuYXAgPT09IGZhbHNlID8gKHYpID0+IHYgOiBnc2FwLnV0aWxzLnNuYXAoY29uZmlnLnNuYXAgfHwgMSksXG4gICAgdG90YWxIZWlnaHQsXG4gICAgY3VyWSxcbiAgICBkaXN0YW5jZVRvU3RhcnQsXG4gICAgZGlzdGFuY2VUb0xvb3AsXG4gICAgaXRlbSxcbiAgICBpO1xuXG4gIGdzYXAuc2V0KGl0ZW1zLCB7XG4gICAgeVBlcmNlbnQ6IChpLCBlbCkgPT4ge1xuICAgICAgbGV0IGggPSAoaGVpZ2h0c1tpXSA9IHBhcnNlRmxvYXQoZ3NhcC5nZXRQcm9wZXJ0eShlbCwgXCJoZWlnaHRcIiwgXCJweFwiKSkpO1xuICAgICAgeVBlcmNlbnRzW2ldID0gc25hcChcbiAgICAgICAgKHBhcnNlRmxvYXQoZ3NhcC5nZXRQcm9wZXJ0eShlbCwgXCJ5XCIsIFwicHhcIikpIC8gaCkgKiAxMDAgK1xuICAgICAgICAgIGdzYXAuZ2V0UHJvcGVydHkoZWwsIFwieVBlcmNlbnRcIilcbiAgICAgICk7XG4gICAgICByZXR1cm4geVBlcmNlbnRzW2ldO1xuICAgIH0sXG4gIH0pO1xuICBjb25zb2xlLmxvZyh5UGVyY2VudHMsIGhlaWdodHMpO1xuICBnc2FwLnNldChpdGVtcywgeyB5OiAwIH0pO1xuICB0b3RhbEhlaWdodCA9XG4gICAgaXRlbXNbbGVuZ3RoIC0gMV0ub2Zmc2V0VG9wICtcbiAgICAoeVBlcmNlbnRzW2xlbmd0aCAtIDFdIC8gMTAwKSAqIGhlaWdodHNbbGVuZ3RoIC0gMV0gLVxuICAgIHN0YXJ0WSArXG4gICAgaXRlbXNbbGVuZ3RoIC0gMV0ub2Zmc2V0SGVpZ2h0ICpcbiAgICAgIGdzYXAuZ2V0UHJvcGVydHkoaXRlbXNbbGVuZ3RoIC0gMV0sIFwic2NhbGVZXCIpICtcbiAgICAocGFyc2VGbG9hdChjb25maWcucGFkZGluZ1JpZ2h0KSB8fCAwKTtcbiAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgaXRlbSA9IGl0ZW1zW2ldO1xuICAgIGN1clkgPSAoeVBlcmNlbnRzW2ldIC8gMTAwKSAqIGhlaWdodHNbaV07XG4gICAgZGlzdGFuY2VUb1N0YXJ0ID0gaXRlbS5vZmZzZXRUb3AgKyBjdXJZIC0gc3RhcnRZO1xuICAgIGRpc3RhbmNlVG9Mb29wID1cbiAgICAgIGRpc3RhbmNlVG9TdGFydCArIGhlaWdodHNbaV0gKiBnc2FwLmdldFByb3BlcnR5KGl0ZW0sIFwic2NhbGVZXCIpO1xuICAgIHRsLnRvKFxuICAgICAgaXRlbSxcbiAgICAgIHtcbiAgICAgICAgeVBlcmNlbnQ6IHNuYXAoKChjdXJZIC0gZGlzdGFuY2VUb0xvb3ApIC8gaGVpZ2h0c1tpXSkgKiAxMDApLFxuICAgICAgICBkdXJhdGlvbjogZGlzdGFuY2VUb0xvb3AgLyBwaXhlbHNQZXJTZWNvbmQsXG4gICAgICB9LFxuICAgICAgMFxuICAgIClcbiAgICAgIC5mcm9tVG8oXG4gICAgICAgIGl0ZW0sXG4gICAgICAgIHtcbiAgICAgICAgICB5UGVyY2VudDogc25hcChcbiAgICAgICAgICAgICgoY3VyWSAtIGRpc3RhbmNlVG9Mb29wICsgdG90YWxIZWlnaHQpIC8gaGVpZ2h0c1tpXSkgKiAxMDBcbiAgICAgICAgICApLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgeVBlcmNlbnQ6IHlQZXJjZW50c1tpXSxcbiAgICAgICAgICBkdXJhdGlvbjpcbiAgICAgICAgICAgIChjdXJZIC0gZGlzdGFuY2VUb0xvb3AgKyB0b3RhbEhlaWdodCAtIGN1clkpIC8gcGl4ZWxzUGVyU2Vjb25kLFxuICAgICAgICAgIGltbWVkaWF0ZVJlbmRlcjogZmFsc2UsXG4gICAgICAgIH0sXG4gICAgICAgIGRpc3RhbmNlVG9Mb29wIC8gcGl4ZWxzUGVyU2Vjb25kXG4gICAgICApXG4gICAgICAuYWRkKFwibGFiZWxcIiArIGksIGRpc3RhbmNlVG9TdGFydCAvIHBpeGVsc1BlclNlY29uZCk7XG4gICAgdGltZXNbaV0gPSBkaXN0YW5jZVRvU3RhcnQgLyBwaXhlbHNQZXJTZWNvbmQ7XG4gIH1cblxuICByZXR1cm4gdGw7XG59XG5cbmZ1bmN0aW9uIHNldExldHRlcnNGYWRlSW5VcCgpIHtcbiAgbGV0IGVsZW1lbnRzMiA9IGdzYXAudXRpbHMudG9BcnJheShcIi5qcy1hbmltLWZhZGVJblVwXCIpO1xuXG4gIGVsZW1lbnRzMi5mb3JFYWNoKChlbCkgPT4ge1xuICAgIGNvbnN0IGRlbGF5VGltZSA9IGVsLmRhdGFzZXQuZGVsYXkgPyBlbC5kYXRhc2V0LmRlbGF5IDogMDtcbiAgICBnc2FwLnRvKGVsLCB7XG4gICAgICBzY3JvbGxUcmlnZ2VyOiB7XG4gICAgICAgIHRyaWdnZXI6IGVsLFxuICAgICAgICBzdGFydDogXCJ0b3AgNzUlXCIsXG4gICAgICAgIGRlbGF5OiBkZWxheVRpbWUsXG4gICAgICAgIG9uRW50ZXI6ICgpID0+IHtcbiAgICAgICAgICBlbC5jbGFzc0xpc3QuYWRkKFwiLW1vdmVcIik7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0pO1xuICB9KTtcblxuICBjb25zdCB0YXJnZXRzID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcIi5qcy1sZXR0ZXJzZmFkZUluVXBcIik7XG4gIHRhcmdldHMuZm9yRWFjaCgod29yZCkgPT4ge1xuICAgIGNvbnN0IHRleHQgPSB3b3JkLnRleHRDb250ZW50O1xuICAgIGxldCBsZXR0ZXJzID0gdGV4dC5zcGxpdChcIlwiKTtcbiAgICBpZiAobGV0dGVycy5pbmNsdWRlcyhcIsKuXCIpKSB7XG4gICAgICBjb25zdCBpID0gbGV0dGVycy5pbmRleE9mKFwiwq5cIik7XG4gICAgICBsZXR0ZXJzLnNwbGljZShpIC0gMSwgMSwgbGV0dGVyc1tpIC0gMV0gKyBcIjxzdXA+wq48L3N1cD5cIik7XG4gICAgICBsZXR0ZXJzLnNwbGljZShpLCAxKTtcbiAgICB9XG5cbiAgICBsZXQgbmV3VGV4dCA9IFwiXCI7XG4gICAgLy8gbGV0dGVy44GMJm5ic3A744Gq44KJPHNwYW4gY2xhc3M9J2xldHRlcic+Jm5ic3A7PC9zcGFuPuOBq+WkieaPm1xuICAgIGxldHRlcnMuZm9yRWFjaCgobGV0dGVyKSA9PiB7XG5cbiAgICAgIGNvbnN0IHNwYW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwic3BhblwiKTtcbiAgICAgIHNwYW4uY2xhc3NMaXN0LmFkZChcImxldHRlclwiKTtcblxuICAgICAgaWYgKGxldHRlciA9PT0gXCIgXCIpIHtcbiAgICAgICAgbGV0dGVyID0gXCImbmJzcDtcIjtcbiAgICAgICAgc3Bhbi5zdHlsZS5taW5XaWR0aCA9IFwiMC4xNWVtXCI7XG4gICAgICB9XG4gICAgICBzcGFuLmlubmVySFRNTCA9IGxldHRlcjtcbiAgICAgIG5ld1RleHQgKz0gXCI8c3BhbiBjbGFzcz0nbGV0dGVyJz5cIiArIGxldHRlciArIFwiPC9zcGFuPlwiO1xuICAgIH0pO1xuICAgIHdvcmQuaW5uZXJIVE1MID0gbmV3VGV4dDtcbiAgICAvLyB3b3JkLmlubmVySFRNTOOCknNwYW7jgaflm7LjgoBcbiAgICB3b3JkLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cImpzLWxldHRlcnNmYWRlSW5VcF90eHRcIj4ke3dvcmQuaW5uZXJIVE1MfTwvc3Bhbj5gO1xuICB9KTtcbiAgdGFyZ2V0cy5mb3JFYWNoKChlbCkgPT4ge1xuICAgIGlmICghZWwpIHJldHVybjtcblxuICAgIC8vZWzjga5vcGFjaXR544KSMeOBq+OBmeOCi1xuICAgIGdzYXAuc2V0KGVsLCB7XG4gICAgICBvcGFjaXR5OiAxLFxuICAgIH0pO1xuICAgIC8vZWzjga7kuK3jga5zcGFu44KS5YWo44Gm5Y+W5b6XXG4gICAgY29uc3Qgc3BhbnMgPSBnc2FwLnV0aWxzLnRvQXJyYXkoZWwucXVlcnlTZWxlY3RvckFsbChcIi5sZXR0ZXJcIikpO1xuICAgIC8vIGNvbnN0IGNvbG9ycyA9IFtcbiAgICAvLyAgIFwiI0Y4RjcxMVwiLFxuICAgIC8vICAgXCIjMTRGN0Y4XCIsXG4gICAgLy8gICBcIiMxMUY4MTFcIixcbiAgICAvLyAgIFwiI0Y4MTZGOFwiLFxuICAgIC8vICAgXCIjRUExNDEzXCIsXG4gICAgLy8gICBcIiMxNjE2RjdcIixcbiAgICAvLyAgIFwiI0Y4RjcxMVwiLFxuICAgIC8vIF07XG4gICAgLy9lbOOBruS4reOBrnNwYW7jgpJzZXRcbiAgICBnc2FwLnNldChzcGFucywge1xuICAgICAgeTogXCIyMDAlXCIsXG4gICAgfSk7XG4gICAgLy8gc3BhbuOBq+mghueVquOBq+iJsuOCkuOBpOOBkeOCi1xuICAgIC8vIHNwYW5zLmZvckVhY2goKHNwYW4sIGluZGV4KSA9PiB7XG4gICAgLy8gICBnc2FwLnNldChzcGFuLCB7XG4gICAgLy8gICAgIGNvbG9yOiBjb2xvcnNbaW5kZXggJSBjb2xvcnMubGVuZ3RoXSxcbiAgICAvLyAgIH0pO1xuICAgIC8vIH0pO1xuICB9KTtcblxuICBjb25zdCBlbGVtZW50czMgPSBnc2FwLnV0aWxzLnRvQXJyYXkoXCIuanMtZmFkZUluVXBPcmRlclwiKTtcblxuICBlbGVtZW50czMuZm9yRWFjaCgoZWwpID0+IHtcbiAgICBnc2FwLnNldChlbC5xdWVyeVNlbGVjdG9yQWxsKFwiLmpzLWZhZGVJblVwT3JkZXJfY2hpbGRcIiksIHtcbiAgICAgIHk6IDMwLFxuICAgICAgb3BhY2l0eTogMCxcbiAgICB9KTtcbiAgICBjb25zdCBpdGVtcyA9IGdzYXAudXRpbHMudG9BcnJheShcbiAgICAgIGVsLnF1ZXJ5U2VsZWN0b3JBbGwoXCIuanMtZmFkZUluVXBPcmRlcl9jaGlsZFwiKVxuICAgICk7XG4gICAgY29uc3QgaXRlbVRpbWVsaW5lID0gZ3NhcC50aW1lbGluZSh7XG4gICAgICBzY3JvbGxUcmlnZ2VyOiB7XG4gICAgICAgIHRyaWdnZXI6IGVsLFxuICAgICAgICBzdGFydDogXCJ0b3AgNzUlXCIsXG4gICAgICAgIC8vIG9uRW50ZXI6ICgpID0+IHtcbiAgICAgICAgLy8gICBlbC5jbGFzc0xpc3QuYWRkKCctbW92ZScpXG4gICAgICAgIC8vIH1cbiAgICAgIH0sXG4gICAgfSk7XG4gICAgaXRlbVRpbWVsaW5lLnRvKGl0ZW1zLCB7XG4gICAgICB5OiAwLFxuICAgICAgb3BhY2l0eTogMSxcbiAgICAgIGR1cmF0aW9uOiAyLFxuICAgICAgc3RhZ2dlcjogMC4zLFxuICAgICAgZWFzZTogXCJleHBvLm91dFwiLFxuICAgIH0pO1xuICB9KTtcbn1cbmZ1bmN0aW9uIHBsYXlTY3JvbGxBbmltYXRpb24oKSB7XG4gIGNvbnN0IHRhcmdldHMgPSBnc2FwLnV0aWxzLnRvQXJyYXkoXCIuanMtc2Nyb2xsSW5Nb3ZlXCIpO1xuICB0YXJnZXRzLmZvckVhY2goKGVsKSA9PiB7XG4gICAgaWYgKCFlbCkgcmV0dXJuO1xuXG4gICAgIGNvbnN0IHNwYW5zID0gZ3NhcC51dGlscy50b0FycmF5KGVsLnF1ZXJ5U2VsZWN0b3JBbGwoXCIubGV0dGVyXCIpKTtcblxuICAgIGdzYXAudG8oZWwsIHtcbiAgICAgIHNjcm9sbFRyaWdnZXI6IHtcbiAgICAgICAgdHJpZ2dlcjogZWwsXG4gICAgICAgIHN0YXJ0OiBcInRvcCA3NSVcIixcbiAgICAgICAgb25jZTogdHJ1ZSxcbiAgICAgICAgLy8gbWFya2VyczogdHJ1ZSxcbiAgICAgICAgb25FbnRlcjogKCkgPT4ge1xuICAgICAgICAvLyDjgoLjgZdoMeOBjC5qcy1sZXR0ZXJzZmFkZUluVXDjgpLmjIHjgaPjgabjgYTjgabjgIHjgrvjg4Pjgrfjg6fjg7Pjgrnjg4jjg6zjg7zjgrjjgasnd29ya3NTY3JvbGxQb3Mn44GLJ25ld3NTY3JvbGxQb3Mn44GM44GC44Gj44Gf44KJ44K544Kt44OD44OXXG4gICAgICAgICAgaWYgKFxuICAgICAgICAgICAgZWwuY2xhc3NMaXN0LmNvbnRhaW5zKFwianMtbGV0dGVyc2ZhZGVJblVwXCIpICYmXG4gICAgICAgICAgICAoKHNlc3Npb25TdG9yYWdlLmdldEl0ZW0oXCJ3b3Jrc1Njcm9sbFBvc1wiKSAmJlxuICAgICAgICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLnBfd29ya3NcIikpIHx8XG4gICAgICAgICAgICAgIChlbC5jbGFzc0xpc3QuY29udGFpbnMoXCJqcy1sZXR0ZXJzZmFkZUluVXBcIikgJiZcbiAgICAgICAgICAgICAgICBzZXNzaW9uU3RvcmFnZS5nZXRJdGVtKFwibmV3c1Njcm9sbFBvc1wiKSAmJlxuICAgICAgICAgICAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIucF9uZXdzXCIpKSlcbiAgICAgICAgICApIHtcbiAgICAgICAgICAgIC8vIHNwYW5z44KS5YWo44GmeTow44Gr44GZ44KLXG4gICAgICAgICAgICBnc2FwLnNldChzcGFucywge1xuICAgICAgICAgICAgICB5OiAwLFxuICAgICAgICAgICAgICBjb2xvcjogXCIjZmZmXCIsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICB9IGVsc2UgaWYgKGVsLmNsYXNzTGlzdC5jb250YWlucyhcImpzLWxldHRlcnNmYWRlSW5VcFwiKSkge1xuICAgICAgICAgICAgX2xldHRlcnNTbGlkZUluVXAoc3BhbnMpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoZWwuY2xhc3NMaXN0LmNvbnRhaW5zKFwiLWJvdW5jZS1pblwiKSkge1xuICAgICAgICAgICAgY29uc3QgZGVsYXkgPSBlbC5kYXRhc2V0LmRlbGF5ID8gZWwuZGF0YXNldC5kZWxheSA6IDA7XG4gICAgICAgICAgICBnc2FwLnRvKGVsLCB7XG4gICAgICAgICAgICAgIC8vIGVs44Gu5a2Q6KaB57Sg44Gr44Kv44Op44K5Jy1tb3ZlJ+OCkuS7mOS4jlxuICAgICAgICAgICAgICBkZWxheTogZGVsYXksXG4gICAgICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICAgICAgICBlbC5jaGlsZHJlblswXS5jbGFzc0xpc3QuYWRkKFwiLW1vdmVcIik7XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgZWwuY2xhc3NMaXN0LmFkZChcIi1tb3ZlXCIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSk7XG4gIH0pO1xufVxuXG5cblxuZnVuY3Rpb24gX2xldHRlcnNTbGlkZUluVXAoZWxlbWVudHMpIHtcbiAgY29uc3QgdHRsVGltZWxpbmUgPSBnc2FwLnRpbWVsaW5lKCk7XG5cbiAgLy9lbOOBruS4reOBrnNwYW7jgYzkuIvjgYvjgonkuIrjgavjg5Xjgqfjg7zjg4njgqTjg7NcbiAgdHRsVGltZWxpbmUudG8oZWxlbWVudHMsIHtcbiAgICB5OiBcIi00MCVcIixcbiAgICBkdXJhdGlvbjogMC42LFxuICAgIGVhc2U6IFwicG93ZXI0LmluT3V0XCIsXG4gICAgc3RhZ2dlcjoge1xuICAgICAgZWFjaDogMC4wNSxcbiAgICAgIG9uQ29tcGxldGU6IGZ1bmN0aW9uICgpIHtcbiAgICAgICAgZ3NhcC50byh0aGlzLnRhcmdldHMoKVswXSwge1xuICAgICAgICAgIHk6IDEsXG4gICAgICAgICAgY29sb3I6IFwiI2ZmZlwiLFxuICAgICAgICAgIGR1cmF0aW9uOiAwLjMsXG4gICAgICAgICAgZWFzZTogXCJjaXJjLmluXCIsXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9LFxuICB9KTtcbn1cblxuZnVuY3Rpb24gYWJvdXRQYXJhbGxheCgpIHtcbiAgY29uc3QgYWJvdXRDb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImFib3V0LWNvbnRhaW5lclwiKTtcbiAgY29uc3QgYWJvdXRCZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwiYWJvdXQtYmdcIik7XG5cbiAgaWYgKCFhYm91dENvbnRhaW5lciB8fCAhYWJvdXRCZykgcmV0dXJuO1xuXG4gIGdzYXAuc2V0KGFib3V0QmcsIHsgeTogXCItMTAlXCIgfSk7XG5cbiAgY29uc3QgdGwgPSBnc2FwLnRpbWVsaW5lKHtcbiAgICBzY3JvbGxUcmlnZ2VyOiB7XG4gICAgICB0cmlnZ2VyOiBhYm91dENvbnRhaW5lcixcbiAgICAgIHN0YXJ0OiBcInRvcCBib3R0b21cIixcbiAgICAgIGVuZDogXCJib3R0b20gdG9wXCIsXG4gICAgICBzY3J1YjogdHJ1ZSxcblxuICAgIH0sXG4gIH0pO1xuXG4gIHRsLnRvKGFib3V0QmcsIHtcbiAgICB5OiBcIi0xMCVcIixcbiAgICBkdXJhdGlvbjogMSxcbiAgICBlYXNlOiBcIm5vbmVcIixcbiAgfSkudG8oYWJvdXRCZywge1xuICAgIHk6IDAsXG4gICAgZHVyYXRpb246IDEsXG4gICAgZWFzZTogXCJub25lXCIsXG4gIH0pO1xufVxuXG5mdW5jdGlvbiBzY3JvbGxOYXZpZ2F0aW9uKCkge1xuICBjb25zdCBuYXYgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKCcuY19uYXZpX3Njcm9sbCcpO1xuICBpZiAoIW5hdikgcmV0dXJuO1xuICBjb25zdCBib2R5SGVpZ2h0ID0gZG9jdW1lbnQuYm9keS5vZmZzZXRIZWlnaHQ7XG4gIGNvbnN0IGZvb3RlcmhlaWdodCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIubF9mb290ZXJcIik/IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIubF9mb290ZXJcIikub2Zmc2V0SGVpZ2h0IDogMDtcbiAgY29uc3QgZm9vdGVyQ29udGFjdEhlaWdodCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5sX2Zvb3Rlcl9jb250YWN0Jyk/IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5sX2Zvb3Rlcl9jb250YWN0Jykub2Zmc2V0SGVpZ2h0IDogMDtcblxuICBjb25zdCBob3Jpem9udGFsQ29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIucF90b3Bfc2VydmljZV9ob3Jpem9udGFsXCIpO1xuICBjb25zdCBob3Jpem9udGFsQ29udGVudFdpZHRoID0gaG9yaXpvbnRhbENvbnRlbnQgPyBob3Jpem9udGFsQ29udGVudC5vZmZzZXRXaWR0aCA6IDA7XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdzY3JvbGwnLCAoKSA9PiB7XG4gICAgY29uc3Qgc2Nyb2xsUG9zID0gd2luZG93LnNjcm9sbFkgKyB3aW5kb3cuaW5uZXJIZWlnaHQ7XG4gICAgaWYgKFxuICAgICAgc2Nyb2xsUG9zID5cbiAgICAgIChib2R5SGVpZ2h0ICtcbiAgICAgICAgaG9yaXpvbnRhbENvbnRlbnRXaWR0aCAqIDIpIC1cbiAgICAgICAgKGZvb3RlcmhlaWdodCArIGZvb3RlckNvbnRhY3RIZWlnaHQpXG4gICAgKSB7XG4gICAgICBuYXYuY2xhc3NMaXN0LmFkZChcImlzLWhpZGRlblwiKTtcbiAgICB9IGVsc2Uge1xuICAgICAgbmF2LmNsYXNzTGlzdC5yZW1vdmUoXCJpcy1oaWRkZW5cIik7XG4gICAgfVxuICB9KTtcbn1cblxuZnVuY3Rpb24gZ2V0UGFnZVBvcygpIHtcbiAgLy8gLnBfd29ya3PjgYsucF9uZXdz44Gu44Oa44O844K45Lul5aSW44Gn44Gv57WC5LqGXG4gIGlmICghZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5wX3dvcmtzLC5wX25ld3NcIikpXG4gICAgcmV0dXJuO1xuXG4gIC8vIC5wX25ld3Pjga7jg5rjg7zjgrjjga7loLTlkIhcbiAgaWYgKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIucF9uZXdzXCIpKSB7XG4gICAgX2dldFNjcm9sbFBvcyhcIm5ld3NcIik7XG4gIH1cbiAgLy8gLnBfd29ya3Pjga7jg5rjg7zjgrjjga7loLTlkIhcbiAgaWYgKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIucF93b3Jrc1wiKSl7XG4gICAgX2dldFNjcm9sbFBvcyhcIndvcmtzXCIpO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNldFBhZ2VQb3MoKSB7XG4gIC8vIC5wX3dvcmtz44GLLnBfbmV3c+OBruODmuODvOOCuOS7peWkluOBp+OBr+e1guS6hlxuICBjb25zdCBwYWdlID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5wX3dvcmtzLCAucF9uZXdzXCIpO1xuICBpZiAoIXBhZ2UpIHtcbiAgICAvLyDjgoLjgZdzZXNzaW9uU3RvcmFnZeOBqyd3b3Jrc19zY3JvbGxQb3Mn44GM44GC44Gj44Gf44KJ5YmK6ZmkXG4gICAgaWYgKHNlc3Npb25TdG9yYWdlLmdldEl0ZW0oXCJ3b3Jrc1Njcm9sbFBvc1wiKSkge1xuICAgICAgc2Vzc2lvblN0b3JhZ2UucmVtb3ZlSXRlbShcIndvcmtzU2Nyb2xsUG9zXCIpO1xuICAgIH1cbiAgICBpZiAoc2Vzc2lvblN0b3JhZ2UuZ2V0SXRlbShcIm5ld3NTY3JvbGxQb3NcIikpIHtcbiAgICAgIHNlc3Npb25TdG9yYWdlLnJlbW92ZUl0ZW0oXCJuZXdzU2Nyb2xsUG9zXCIpO1xuICAgIH1cbiAgICByZXR1cm47XG4gIH1cblxuICAvLyAucF9uZXdz44Gu44Oa44O844K444Gu5aC05ZCIXG4gIGlmIChkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLnBfbmV3c1wiKSkge1xuICAgIF9zZXRTY3JvbGxQb3MoXCJuZXdzXCIpO1xuICB9XG4gIC8vIC5wX3dvcmtz44Gu44Oa44O844K444Gu5aC05ZCIXG4gIGlmIChkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLnBfd29ya3NcIikpIHtcbiAgICBfc2V0U2Nyb2xsUG9zKFwid29ya3NcIik7XG4gIH1cbn1cblxuZnVuY3Rpb24gX2dldFNjcm9sbFBvcyhuYW1lKSB7XG4gIC8vIHBhZ2XlhoXjga4uY19uYXZfdGF4b25vbWllc+OCkuWPluW+l1xuICBjb25zdCBwYWdlID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihgLnBfJHtuYW1lfWApO1xuICBpZiAoIXBhZ2UpIHJldHVybjtcbiAgY29uc3QgbmF2ID0gcGFnZS5xdWVyeVNlbGVjdG9yQWxsKFwiLmNfbmF2X3RheG9ub21pZXNcIik7XG4gIC8vIG5hduWGheOBrmHjgpLjgq/jg6rjg4Pjgq/jgZfjgZ/pmpvjgIHjgrnjgq/jg63jg7zjg6vph4/jgpLkv53lrZhcbiAgbmF2LmZvckVhY2goKG4pID0+IHtcbiAgICBjb25zdCBsaW5rcyA9IG4ucXVlcnlTZWxlY3RvckFsbChcImFcIik7XG4gICAgbGlua3MuZm9yRWFjaCgobGluaykgPT4ge1xuICAgICAgbGluay5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgKCkgPT4ge1xuICAgICAgICBjb25zb2xlLmxvZygnY2xpY2snKTtcbiAgICAgICAgc2Vzc2lvblN0b3JhZ2Uuc2V0SXRlbShgJHtuYW1lfVNjcm9sbFBvc2AsIHdpbmRvdy5zY3JvbGxZKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gX3NldFNjcm9sbFBvcyhuYW1lKSB7XG4gIGNvbnN0IHNjcm9sbFBvcyA9IHNlc3Npb25TdG9yYWdlLmdldEl0ZW0oYCR7bmFtZX1TY3JvbGxQb3NgKTtcbiAgaWYgKHNjcm9sbFBvcykge1xuICAgIHdpbmRvdy5zY3JvbGxUbygwLCBzY3JvbGxQb3MpO1xuXG4gICAgLy8gM+enkuW+jOOBq3Nlc3Npb25TdG9yYWdl44KS5YmK6ZmkXG4gICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBzZXNzaW9uU3RvcmFnZS5yZW1vdmVJdGVtKGAke25hbWV9U2Nyb2xsUG9zYCk7XG4gICAgfSwgMzAwMCk7XG4gIH1cbn1cblxuZnVuY3Rpb24gbG9hZGluZ0FuaW1hdGlvbigpIHtcbiAgY29uc3QgbG9hZGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKFwibG9hZGluZ1wiKTtcbiAgaWYgKCFsb2FkaW5nKSByZXR1cm47XG5cbiAgY29uc3QgZG90cyA9IGxvYWRpbmcucXVlcnlTZWxlY3RvckFsbChcIi5kb3RcIik7XG5cbiAgLy8gZG90c+OCkm9wYWNpdHk6MOOBq3NldFxuICBnc2FwLnNldChkb3RzLCB7XG4gICAgb3BhY2l0eTogMCxcbiAgfSk7XG5cbiAgY29uc3QgbG9hZGluZ1RsID0gZ3NhcC50aW1lbGluZSh7XG4gICAgcmVwZWF0OiAtMSxcbiAgfSk7XG5cbiAgbG9hZGluZ1RsXG4gICAgLnRvKGRvdHNbMF0sIHtcbiAgICAgIG9wYWNpdHk6IDEsXG4gICAgICBkdXJhdGlvbjogMC4zLFxuICAgIH0pXG4gICAgLnRvKFxuICAgICAgZG90c1sxXSxcbiAgICAgIHtcbiAgICAgICAgb3BhY2l0eTogMSxcbiAgICAgICAgZHVyYXRpb246IDAuMyxcbiAgICAgIH0sXG4gICAgICBcIi09MC4yXCJcbiAgICApXG4gICAgLnRvKFxuICAgICAgZG90c1syXSxcbiAgICAgIHtcbiAgICAgICAgb3BhY2l0eTogMSxcbiAgICAgICAgZHVyYXRpb246IDAuMyxcbiAgICAgIH0sXG4gICAgICBcIi09MC4yXCJcbiAgICApXG4gICAgLnRvKFxuICAgICAgZG90cyxcbiAgICAgIHtcbiAgICAgICAgb3BhY2l0eTogMCxcbiAgICAgICAgZHVyYXRpb246IDAuMyxcbiAgICAgICAgc3RhZ2dlcjogMC4yLFxuICAgICAgfSxcbiAgICAgIFwiKz0wLjJcIlxuICAgICk7XG59XG5cbi8qKiA9PT09PT09PT09PT09PT09PT09PT09PT1cbiAqIOWun+ihjFxuICogPT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cbndpbmRvdy5hZGRFdmVudExpc3RlbmVyKFxuICAnRE9NQ29udGVudExvYWRlZCcsXG4gICgpID0+IHtcbiAgICBsb2FkaW5nQW5pbWF0aW9uKCk7XG4gIH0sXG4gIGZhbHNlXG4pO1xud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXG4gICdsb2FkJyxcbiAgKCkgPT4ge1xuICAgIGdldFBhZ2VQb3MoKTtcbiAgICBzZXRQYWdlUG9zKCk7XG4gICAgc2Nyb2xsTmF2aWdhdGlvbigpO1xuICAgIGZuY19zY3JvbGxBbmltYXRpb24oKTtcbiAgICBmbmNfc2xpZGVJbkNpcmNsZSgpO1xuICAgIGxvb3BUaWNrZXIoKTtcbiAgICAvLyBmbmNfaGVhZGVyU2Nyb2xsKCk7XG4gICAgLy8gZm5jX2FkZENsYXNzVG9TaWRlKCk7XG4gICAgb3BlbmluZ0FuaW1hdGlvbigpO1xuICAgIHNldExldHRlcnNGYWRlSW5VcCgpO1xuICAgICAgICBwbGF5U2Nyb2xsQW5pbWF0aW9uKCk7XG5cbiAgICAvLyDjg4jjg4Pjg5fjg5rjg7zjgrjjga7jgb/lrp/ooYxcbiAgICBpZiAoZG9jdW1lbnQuYm9keS5jbGFzc0xpc3QuY29udGFpbnMoJ3BfdG9wJykpIHtcbiAgICAgIC8vIGZuY190b3BNdkFuaW1hdGlvbigpO1xuICAgICAgYW5pbWF0aW9uKCk7XG4gICAgICBmbmNfdG9wSG9yaXpvbnRhbFNjcm9sbCgpO1xuICAgICAgZm5jX3Njcm9sbEluV29ya3MoKTtcbiAgICAgIGFib3V0UGFyYWxsYXgoKTtcbiAgICB9XG4gIH0sXG4gIGZhbHNlXG4pO1xuIiwiLy8g44OW44Os44Kk44Kv44Od44Kk44Oz44OIXG5jb25zdCBCUkVBS1BPSU5UUyA9IHtcbiAgc3BsOiAzNzYsXG4gIHBjOiA3NjgsXG4gIGxnOiA5ODAsXG4gIHhsOiAxNDQwXG59XG5cbmNvbnN0IG1xID0gKChicCkgPT4ge1xuICBjbGFzcyBNUSB7XG4gICAgbWF0Y2hNZWRpYShicCkge1xuICAgICAgcmV0dXJuIHdpbmRvdy5tYXRjaE1lZGlhKGAobWluLXdpZHRoOiAke0JSRUFLUE9JTlRTW2JwXX1weClgKTtcbiAgICB9XG4gICAgaXNNcShicCkge1xuICAgICAgY29uc3QgTUVESUFfUVVFUlkgPSB0aGlzLm1hdGNoTWVkaWEoYnApO1xuICAgICAgLy8g44OW44Os44Kk44Kv44Od44Kk44Oz44OI5Lul5LiK44GL5Yik5a6aXG4gICAgICByZXR1cm4gTUVESUFfUVVFUlkubWF0Y2hlcztcbiAgICB9XG4gIH1cblxuICByZXR1cm4gbmV3IE1RKCk7XG59KSgpO1xuXG5leHBvcnQgZGVmYXVsdCBtcTtcbiIsIi8qKlxuICog44Oi44O844OA44OrXG4gKi9cbmltcG9ydCBnc2FwIGZyb20gXCJnc2FwXCI7XG5pbXBvcnQgeyBib2R5U2Nyb2xsRml4ZWQgfSBmcm9tICcuL2JvZHlTY3JvbGxGaXhlZCc7XG5cbmNvbnN0IE1PREFMX09QRU5fVFJJR0dFUiA9ICcuanMtbW9kYWxfb3Blbic7XG5jb25zdCBNT0RBTF9DTE9TRV9UUklHR0VSID0gJy5qcy1tb2RhbF9jbG9zZSc7XG5jb25zdCBNT0RBTF9DT05UQUlORVIgPSAnLmpzLW1vZGFsJztcbmNvbnN0IE9QRU5fQ0xBU1MgPSAnaXMtb3BlbmVkJztcbmNvbnN0IENMT1NFX0NMQVNTID0gJ2lzLWNsb3NpbmcnO1xuY29uc3QgU1BFRUQgPSA0MDA7XG5cbi8qKiA9PT09PT09PT09PT09PT09PT09PT09PT1cbiAqIOODouODvOODgOODq+WFsemAmuioreWumlxuICogPT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cbmZ1bmN0aW9uIF9tb2RhbEluaXQodGFyZ2V0KSB7XG4gIGNvbnN0IHRhcmdldF9tb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKHRhcmdldCk7XG4gIGNvbnN0IGNvbnRlbnQgPSB0YXJnZXRfbW9kYWwucXVlcnlTZWxlY3RvcihcIi5jX21vZGFsX2NvbnRlbnRcIik7XG4gIGNvbnNvbGUubG9nKGNvbnRlbnQpO1xuICBnc2FwLnNldChjb250ZW50LCB7XG4gICAgc2NhbGU6IDAuMyxcbiAgfSk7XG5cbiAgaWYgKHRhcmdldF9tb2RhbCkge1xuICAgIGJvZHlTY3JvbGxGaXhlZCh0cnVlKTsgLy/jgrnjgq/jg63jg7zjg6vlgZzmraJcbiAgICB0YXJnZXRfbW9kYWwuc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XG4gICAgdGFyZ2V0X21vZGFsLmNsYXNzTGlzdC5hZGQoT1BFTl9DTEFTUyk7XG5cbiAgICAvLyBjb250ZW5044KSZ3NhcOOBp+OCouODi+ODoeODvOOCt+ODp+ODs1xuICAgIGdzYXAudG8oY29udGVudCwge1xuICAgICAgc2NhbGU6IDEsXG4gICAgICBkdXJhdGlvbjogMC43LFxuICAgICAgZWFzZTogXCJCb3VuY2UuZWFzZU91dFwiLFxuICAgIH0pO1xuXG4gICAgLy8gLy/jgqLjg4vjg6Hjg7zjgrfjg6fjg7PnlKjjga7jgq/jg6njgrnjgpLliYrpmaRcbiAgICAvLyBzZXRUaW1lb3V0KGZ1bmN0aW9uICgpIHtcbiAgICAvLyAgIHRhcmdldF9tb2RhbC5jbGFzc0xpc3QucmVtb3ZlKE9QRU5fQ0xBU1MpO1xuICAgIC8vIH0sIFNQRUVEKTtcbiAgfVxufVxuXG4vL+mWieOBmOOCi1xuZnVuY3Rpb24gX21vZGFsQ2xvc2VJbml0KHRhcmdldCkge1xuICBsZXQgdGFyZ2V0X21vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQodGFyZ2V0KTtcbiAgaWYgKHRhcmdldF9tb2RhbCkge1xuICAgIHRhcmdldF9tb2RhbC5jbGFzc0xpc3QuYWRkKENMT1NFX0NMQVNTKTtcblxuICAgIC8vIOOCouODi+ODoeODvOOCt+ODp+ODs+eUqOOBruOCr+ODqeOCueOCkuWJiumZpFxuICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gKCkge1xuICAgICAgdGFyZ2V0X21vZGFsLmNsYXNzTGlzdC5yZW1vdmUoT1BFTl9DTEFTUyk7XG4gICAgICB0YXJnZXRfbW9kYWwuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICAgIHRhcmdldF9tb2RhbC5jbGFzc0xpc3QucmVtb3ZlKENMT1NFX0NMQVNTKTtcbiAgICAgIC8vIOODouODvOODgOODq+OBjOmWieOBmOOBn+OBqOOBjeOCueOCr+ODreODvOODq+W+qea0u1xuICAgICAgYm9keVNjcm9sbEZpeGVkKGZhbHNlKTsgLy8g44K544Kv44Ot44O844Or5b6p5rS7XG4gICAgfSwgU1BFRUQpO1xuICB9XG5cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG4vL+ODnOOCv+ODs+OCr+ODquODg+OCr+OBp+ODouODvOODgOODq+mWi+OBj1xuZnVuY3Rpb24gX21vZGFsT3BlbkluaXQoKSB7XG4gIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoTU9EQUxfT1BFTl9UUklHR0VSKS5mb3JFYWNoKGZ1bmN0aW9uKHRyaWdnZXIpIHtcbiAgICB0cmlnZ2VyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgZnVuY3Rpb24oZSkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuXG4gICAgICAvLyDplovjgY/jg6Ljg7zjg4Djg6vjgr/jg7zjgrLjg4Pjg4jjgpLlj5blvpdcbiAgICAgIGxldCB0YXJnZXQgPSB0aGlzLmdldEF0dHJpYnV0ZSgnZGF0YS10YXJnZXQnKTtcbiAgICAgIGxldCB0YXJnZXRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKHRhcmdldCk7XG5cbiAgICAgIC8vIOOBmeOBp+OBq+mWi+OBhOOBpuOBhOOCi+ODouODvOODgOODq+OBjOOBguOCjOOBsOmWieOBmOOCi1xuICAgICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChNT0RBTF9DT05UQUlORVIpLmZvckVhY2goZnVuY3Rpb24obW9kYWwpIHtcbiAgICAgICAgaWYgKG1vZGFsICE9PSB0YXJnZXRNb2RhbCkge1xuICAgICAgICAgIG1vZGFsLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBfbW9kYWxJbml0KHRhcmdldCk7XG4gICAgfSk7XG4gIH0pO1xufVxuXG4vKiogPT09PT09PT09PT09PT09PT09PT09PT09XG4gKiDjg5zjgr/jg7PmirzkuIvmmYLjgavjg6Ljg7zjg4Djg6vlh7rnj75cbiAqID09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG5mdW5jdGlvbiBmbmNfbW9kYWxDdHJsKCkge1xuICAvLyDjg6Ljg7zjg4Djg6vjgqbjgqPjg7Pjg4njgqbjgpLplovjgY9cbiAgX21vZGFsT3BlbkluaXQoKTtcblxuICAvLyDjg6Ljg7zjg4Djg6vjgqbjgqPjg7Pjg4njgqbjgpLplonjgZjjgotcbiAgJChNT0RBTF9DTE9TRV9UUklHR0VSKS5vbignY2xpY2snLCBmdW5jdGlvbiAoZSkge1xuICAgIC8v44K/44O844Ky44OD44OI44KS5Y+W5b6XXG4gICAgbGV0IHRhcmdldCA9ICQoZS50YXJnZXQpLnBhcmVudHMoTU9EQUxfQ09OVEFJTkVSKS5hdHRyKCdpZCcpO1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBfbW9kYWxDbG9zZUluaXQodGFyZ2V0KTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIGZuY19zZXRIb3ZlclVwQnRuICgpIHtcbiAgY29uc3QgaG92ZXJVcEJ0bnMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcuanMtaG92ZXJVcCcpO1xuICBob3ZlclVwQnRucy5mb3JFYWNoKGZ1bmN0aW9uKGJ0bikge1xuICAgIGlmICghYnRuKSByZXR1cm47XG5cbiAgICBjb25zdCB0ZXh0ID0gYnRuLnRleHRDb250ZW50O1xuICAgIGJ0bi5pbm5lckhUTUwgPSBgPHNwYW4+JHt0ZXh0fTwvc3Bhbj5gO1xuICAgIC8vIGJ0bi5pbm5lckhUTUzjgpLlvozjgo3jgavov73liqBcbiAgICBidG4uaW5uZXJIVE1MICs9IGA8c3Bhbj4ke3RleHR9PC9zcGFuPmA7XG5cbiAgICAvL+OCguOBl2J0buOBjGHjgr/jgrDjgarjgolidG4uaW5uZXJIVE1M44KSc3BhbuOBp+WbsuOCgFxuICAgIGlmIChidG4udGFnTmFtZSA9PT0gJ0EnKSB7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYDxzcGFuIGNsYXNzPVwianMtaG92ZXJVcF90eHRcIj4ke2J0bi5pbm5lckhUTUx9PC9zcGFuPmA7XG4gICAgfVxuICB9KTtcbn1cblxuXG5mdW5jdGlvbiBhY2NlcHRhbmNlQ2hlY2soKSB7XG4gIGNvbnN0IGZvcm0gPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiLndwY2Y3LWZvcm1cIik7XG4gIGlmICghZm9ybSkgcmV0dXJuO1xuICBjb25zdCByZXF1aXJlZCA9IGZvcm0ucXVlcnlTZWxlY3RvckFsbChcbiAgICBcIi53cGNmNy12YWxpZGF0ZXMtYXMtcmVxdWlyZWQsLmpzLWFjY2VwdGFuY2VDaGVja1wiXG4gICk7XG4gIGxldCByZXF1aXJlZEFycmF5ID0ge307XG4gIGNvbnN0IHN1Ym1pdCA9IGZvcm0ucXVlcnlTZWxlY3RvcihcImJ1dHRvblt0eXBlPSdzdWJtaXQnXVwiKTtcblxuICBpZiAocmVxdWlyZWQubGVuZ3RoID4gMCAmJiBzdWJtaXQpIHtcbiAgICAvLyBJbml0aWFsaXplIHJlcXVpcmVkQXJyYXkgZm9yIGFsbCByZXF1aXJlZCBmaWVsZHNcbiAgICByZXF1aXJlZC5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgaWYgKCFlbC5uYW1lKSByZXR1cm47XG4gICAgICBpZiAoZWwudHlwZSA9PT0gXCJjaGVja2JveFwiIHx8IGVsLnR5cGUgPT09IFwicmFkaW9cIikge1xuICAgICAgICBpZiAoIWVsLmNoZWNrZWQpIHtcbiAgICAgICAgICByZXF1aXJlZEFycmF5W2VsLm5hbWVdID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZWwudmFsdWUgPT09IFwiXCIpIHtcbiAgICAgICAgcmVxdWlyZWRBcnJheVtlbC5uYW1lXSA9IGZhbHNlO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gU2V0IGluaXRpYWwgc3RhdGUgb2Ygc3VibWl0IGJ1dHRvblxuICAgIHN1Ym1pdC5kaXNhYmxlZCA9IE9iamVjdC5rZXlzKHJlcXVpcmVkQXJyYXkpLmxlbmd0aCA+IDA7XG5cbiAgICByZXF1aXJlZC5mb3JFYWNoKChlbCkgPT4ge1xuICAgICAgaWYgKCFlbC5uYW1lKSByZXR1cm47XG4gICAgICAvLyBpbnB1dOOCguOBl+OBj+OBr2NoYW5nZeOCpOODmeODs+ODiOOCkuebo+imluOBmeOCi+OCiOOBhuOBq+WkieabtFxuICAgICAgLy8gZWzjgYxjaGVja2JveOOBruWgtOWQiOOBr2NoYW5nZeOCpOODmeODs+ODiOOCkuebo+imllxuICAgICAgaWYgKGVsLnR5cGUgPT09IFwiY2hlY2tib3hcIiB8fCBlbC50eXBlID09PSBcInJhZGlvXCIpIHtcbiAgICAgICAgZWwuYWRkRXZlbnRMaXN0ZW5lcihcImNoYW5nZVwiLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKGVsLmNoZWNrZWQpIHtcbiAgICAgICAgICAgIGRlbGV0ZSByZXF1aXJlZEFycmF5W2VsLm5hbWVdO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICByZXF1aXJlZEFycmF5W2VsLm5hbWVdID0gZmFsc2U7XG4gICAgICAgICAgfVxuICAgICAgICAgIHN1Ym1pdC5kaXNhYmxlZCA9IE9iamVjdC5rZXlzKHJlcXVpcmVkQXJyYXkpLmxlbmd0aCA+IDA7XG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBlbC5hZGRFdmVudExpc3RlbmVyKFwiaW5wdXRcIiwgKCkgPT4ge1xuICAgICAgICBpZiAoZWwudmFsdWUgPT09IFwiXCIpIHtcbiAgICAgICAgICByZXF1aXJlZEFycmF5W2VsLm5hbWVdID0gZmFsc2U7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgZGVsZXRlIHJlcXVpcmVkQXJyYXlbZWwubmFtZV07XG4gICAgICAgIH1cbiAgICAgICAgc3VibWl0LmRpc2FibGVkID0gT2JqZWN0LmtleXMocmVxdWlyZWRBcnJheSkubGVuZ3RoID4gMDtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG59XG5cblxuXG5cblxuXG4vKiogPT09PT09PT09PT09PT09PT09PT09PT09XG4gKiDlrp/ooYxcbiAqID09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcbiAgJ2xvYWQnLFxuICAoKSA9PiB7XG4gICAgZm5jX21vZGFsQ3RybCgpO1xuICAgIGZuY19zZXRIb3ZlclVwQnRuKCk7XG5cblxuICAgIGFjY2VwdGFuY2VDaGVjaygpO1xuXG4gICAgLy8gZm5jX3Nlc3Npb25Mb2dvdXRNb2RhbCgpO1xuICAgIC8vIGZuY19sb2dvdXRNb2RhbCgpO1xuICAgIC8vIGZuY19tb2RhbFJlZnJlc2goKTtcbiAgfSxcbiAgZmFsc2Vcbik7XG4iLCIvKipcbiAqIHNtb290aFNjcm9sbFxuICovXG5cblxuZnVuY3Rpb24gZm5jX3Ntb290aFNjcm9sbCgpIHtcbiAgLy8gVVJM44Gu44OP44OD44K344Ol44KS5Y+W5b6XXG4gIGNvbnN0IGhhc2ggPSBsb2NhdGlvbi5oYXNoO1xuICBpZiAoIWhhc2gpIHJldHVybjtcblxuICBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQuc2Nyb2xsVG9wID0gMDtcbiAgZG9jdW1lbnQuYm9keS5zY3JvbGxUb3AgPSAwO1xuXG4gIC8vIOOCueOCr+ODreODvOODq+WFiOOBruimgee0oOOCkuWPluW+l1xuICBjb25zdCBUQVJHRVQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChoYXNoLnN1YnN0cmluZygxKSk7XG4gIGlmICghVEFSR0VUKSByZXR1cm47XG5cbiAgc2V0VGltZW91dCgoKSA9PiB7XG5cbiAgLy8g44OY44OD44OA44O86auY44GVXG4gIGNvbnN0IGhlYWRlckhlaWdodCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIubF9oZWFkZXJcIikub2Zmc2V0SGVpZ2h0O1xuXG4gIC8vIFRBUkdFVOOBruS9jee9ruOCkuWPluW+l1xuICBjb25zdCB0YXJnZXRQb3NpdGlvbiA9XG4gICAgVEFSR0VULmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLnRvcCArIHdpbmRvdy5wYWdlWU9mZnNldCAtIGhlYWRlckhlaWdodDtcbiAgLy8g44K544Kv44Ot44O844OrXG4gIHdpbmRvdy5zY3JvbGxUbyh7XG4gICAgdG9wOiB0YXJnZXRQb3NpdGlvbiAtIDEwMCwgLy8gMzBweOOBruS9meeZveOCkui/veWKoFxuICAgIGJlaGF2aW9yOiBcInNtb290aFwiLCAvLyDjgrnjg6Djg7zjgrrjgrnjgq/jg63jg7zjg6tcbiAgfSk7XG59LCAxMCk7IC8vIOWwkeOBl+mBheW7tuOCkuWFpeOCjOOCi+OBk+OBqOOBp+OAgeODmuODvOOCuOOBruiqreOBv+i+vOOBv+OBjOWujOS6huOBl+OBpuOBi+OCieOCueOCr+ODreODvOODq+OBmeOCi1xufVxuXG5mdW5jdGlvbiBmbmNfc21vb3RoU2Nyb2xsQnRuKCkge1xuICAvLyBh44KS5Y+W5b6XXG4gIGNvbnN0ICRzbW9vdGhTY3JvbGxCdG5zID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbChcImFcIik7XG4gICRzbW9vdGhTY3JvbGxCdG5zLmZvckVhY2goZnVuY3Rpb24gKGJ0bikge1xuICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgZnVuY3Rpb24gKGUpIHtcblxuICAgICAgICAvLyBVUkzjga7jg4/jg4Pjgrfjg6XjgpLlj5blvpdcbiAgICAgICAgY29uc3QgaGFzaCA9IHRoaXMuZ2V0QXR0cmlidXRlKFwiaHJlZlwiKTtcbiAgICAgICAgaWYgKCFoYXNoKSByZXR1cm47XG5cbiAgICAgICAgLy8g44K544Kv44Ot44O844Or5YWI44Gu6KaB57Sg44KS5Y+W5b6XXG4gICAgICAgIGNvbnN0IFRBUkdFVCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGhhc2guc3Vic3RyaW5nKDEpKTtcbiAgICAgICAgaWYgKCFUQVJHRVQpIHJldHVybjtcblxuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG5cbiAgICAgICAgLy8g44OY44OD44OA44O86auY44GVXG4gICAgICAgIGNvbnN0IGhlYWRlckhlaWdodCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIubF9oZWFkZXJcIikub2Zmc2V0SGVpZ2h0O1xuXG4gICAgICAgIC8vIFRBUkdFVOOBruS9jee9ruOCkuWPluW+l1xuICAgICAgICBjb25zdCB0YXJnZXRQb3NpdGlvbiA9IFRBUkdFVC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKS50b3AgKyB3aW5kb3cucGFnZVlPZmZzZXQgLSBoZWFkZXJIZWlnaHRcbiAgICAgICAgLy8g44K544Kv44Ot44O844OrXG4gICAgICAgIHdpbmRvdy5zY3JvbGxUbyh7XG4gICAgICAgICAgdG9wOiB0YXJnZXRQb3NpdGlvbuOAgC0gMTAwLCAvLyAzMHB444Gu5L2Z55m944KS6L+95YqgXG4gICAgICAgICAgYmVoYXZpb3I6IFwic21vb3RoXCIgIC8vIOOCueODoOODvOOCuuOCueOCr+ODreODvOODq1xuICAgICAgICB9KTtcbiAgICB9KTtcbiAgfSk7XG59XG5cbi8qKiA9PT09PT09PT09PT09PT09PT09PT09PT1cbiAqIOWun+ihjFxuICogPT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cbndpbmRvdy5hZGRFdmVudExpc3RlbmVyKFxuICBcIkRPTUNvbnRlbnRMb2FkZWRcIixcbiAgKCkgPT4ge1xuICAgIGZuY19zbW9vdGhTY3JvbGxCdG4oKTtcbiAgfSxcbiAgZmFsc2Vcbik7XG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcbiAgXCJsb2FkXCIsXG4gICgpID0+IHtcbiAgICBmbmNfc21vb3RoU2Nyb2xsKCk7XG5cbiAgfSxcbiAgZmFsc2Vcbik7XG4iLCIvKipcbiAqIHN3aXBlciDjgpLkvb/nlKjjgZfjgZ/jgrnjg6njgqTjg4Djg7xcbiAqL1xuXG4vLyBzd2lwZXLjga7oqq3jgb/ovrzjgb9cbmltcG9ydCBTd2lwZXIgZnJvbSBcInN3aXBlci9idW5kbGVcIjtcblxuICAvLyDjgrXjg7zjg5PjgrnntLnku4vjga5UVumiqOOCueODqeOCpOODgOODvFxuICBjb25zdCBmbmNfc3dpcGVyID0gKCkgPT4ge1xuXG4gICAgY29uc3Qgc2xpZGVyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIi5qc19zZXJ2aWNlX3NsaWRlclwiKTtcbiAgICBpZiAoIXNsaWRlcikgcmV0dXJuO1xuXG4gICAgbmV3IFN3aXBlcihzbGlkZXIsIHtcbiAgICAgIGxvb3A6IHRydWUsXG4gICAgICBwYWdpbmF0aW9uOiB7XG4gICAgICAgIGVsOiBcIi5zd2lwZXItcGFnaW5hdGlvblwiLFxuICAgICAgICBjbGlja2FibGU6IHRydWUsXG4gICAgICB9LFxuICAgICAgbmF2aWdhdGlvbjoge1xuICAgICAgICBuZXh0RWw6IFwiLnN3aXBlci1idXR0b24tbmV4dFwiLFxuICAgICAgICBwcmV2RWw6IFwiLnN3aXBlci1idXR0b24tcHJldlwiLFxuICAgICAgfSxcbiAgICAgIHNsaWRlc1BlclZpZXc6IDEsXG4gICAgICBzcGFjZUJldHdlZW46IDIwLFxuICAgIH0pO1xuICB9O1xuXG5cbi8qKiA9PT09PT09PT09PT09PT09PT09PT09PT1cbiAqIOWun+ihjFxuICogPT09PT09PT09PT09PT09PT09PT09PT09PT0gKi9cbndpbmRvdy5hZGRFdmVudExpc3RlbmVyKFxuICBcIkRPTUNvbnRlbnRMb2FkZWRcIixcbiAgKCkgPT4ge1xuICAgIGZuY19zd2lwZXIoKTtcbiAgfSxcbiAgZmFsc2Vcbik7XG4iLCIvKipcbiAqIHRhYlxuICovXG5cbmZ1bmN0aW9uIGZuY190YWIoKXtcblxuICBjb25zdCBuYXYgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKFwiLmpzLXRhYi1uYXZcIik7XG5cbiAgLy8g44K/44OW44Gu5YiH44KK5pu/44GIXG4gIC8vIC5qcy10YWItbmF244Gu55u05LiLbGnjga7kuK3jga5idXR0b27jgpLjgq/jg6rjg4Pjgq/jgZfjgZ/jgolcbiAgbmF2LmZvckVhY2goZnVuY3Rpb24gKGVsZW1lbnQpIHtcbiAgICAvLyBlbGVtZW5044Gu55u05LiLbGnjga7kuK3jga5idXR0b27jgpLlhajjgablj5blvpdcbiAgIGNvbnN0IGJ1dHRvbnMgPSBlbGVtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJsaSA+IGJ1dHRvblwiKTtcbiAgIGJ1dHRvbnMuZm9yRWFjaChmdW5jdGlvbiAoYnV0dG9uKSB7XG4gICAgIGJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgZnVuY3Rpb24gKGUpIHtcblxuICAgICAgIC8vIOODmuODvOOCuOmBt+enu+OCkuatouOCgeOCi1xuICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAvLyB0aGlz44Gu56WW5YWI6KaB57Sg44GuLmpzLXRhYi1uYXbjgpLlj5blvpdcbiAgICAgIHZhciBwYXJlbnQgPSB0aGlzLmNsb3Nlc3QoXCIuanMtdGFiLW5hdlwiKTtcbiAgICAgIC8vIHRoaXPjga7lrZDopoHntKDjga5idXR0b27jga5jbGFzc+OCkuWJiumZpFxuICAgICAgcGFyZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJidXR0b25cIikuZm9yRWFjaChmdW5jdGlvbiAoZWxlbWVudCkge1xuICAgICAgICBlbGVtZW50LmNsYXNzTGlzdC5yZW1vdmUoXCJpcy1hY3RpdmVcIik7XG4gICAgICB9KTtcbiAgICAgIC8vIOOCr+ODquODg+OCr+OBl+OBn2J1dHRvbuOBrmRhdGEtdGFyZ2V044KS5Y+W5b6XXG4gICAgICB2YXIgdGFyZ2V0ID0gdGhpcy5nZXRBdHRyaWJ1dGUoXCJkYXRhLXRhcmdldFwiKTtcbiAgICAgIC8vIOOCr+ODquODg+OCr+OBl+OBn2J1dHRvbuOBq2lzLWFjdGl2ZeOCkuOBpOOBkeOCi1xuICAgICAgdGhpcy5jbGFzc0xpc3QuYWRkKFwiaXMtYWN0aXZlXCIpO1xuXG5cblxuICAgICAgY29uc3QgdGFiQ29udGVudCA9IHBhcmVudC5uZXh0RWxlbWVudFNpYmxpbmc7XG5cblxuXG4gICAgICAvLyBwYXJlbnTjga7mrKHjga7opoHntKDjga4uanMtdGFiLWNvbnRlbnTjga7nm7TkuItkaXbjgpLpnZ7ooajnpLpcbiAgICAgIHRhYkNvbnRlbnRcbiAgICAgICAgLnF1ZXJ5U2VsZWN0b3JBbGwoXCJkaXZcIilcbiAgICAgICAgLmZvckVhY2goZnVuY3Rpb24gKGVsZW1lbnQpIHtcbiAgICAgICAgICBlbGVtZW50LmNsYXNzTGlzdC5yZW1vdmUoXCJpcy1hY3RpdmVcIik7XG4gICAgICAgIH0pO1xuXG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCh0YXJnZXQpLmNsYXNzTGlzdC5hZGQoXCJpcy1hY3RpdmVcIik7XG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vIGJ1dHRvbnPjga7mnIDliJ3jga7opoHntKDjgpLjgq/jg6rjg4Pjgq9cbiAgYnV0dG9uc1swXS5jbGljaygpO1xufSk7XG5cbiAgLy/jg5Hjg6njg6Hjg7zjgr90YWLjgYzjgYLjgovloLTlkIjjgIF0YWLjgpLooajnpLpcbiAgdmFyIHVybCA9IG5ldyBVUkwod2luZG93LmxvY2F0aW9uLmhyZWYpO1xuICB2YXIgdGFiID0gdXJsLnNlYXJjaFBhcmFtcy5nZXQoXCJ0YWJcIik7XG5cbiAgaWYgKHRhYikge1xuXG4gICAgdmFyIHRhYk5hdiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXG4gICAgICAnLmpzLXRhYi1uYXYgPiBsaSA+IGJ1dHRvbltkYXRhLXRhcmdldD1cIicgKyB0YWIgKyAnXCJdJ1xuICAgICk7XG4gICAgaWYgKHRhYk5hdikge1xuICAgICAgdGFiTmF2LmNsaWNrKCk7XG4gICAgfVxuICAgICAgICB2YXIgc3BlZWQgPSAwO1xuICAgICAgICB2YXIgaGVhZGVyID0gJChcIi5sX2hlYWRlclwiKS5vdXRlckhlaWdodCgpICsgMTA7XG4gICAgICAgIHZhciB0YXJnZXQgPSAkKFwiI3RhYlwiKTtcbiAgICAgICAgdmFyIHBvc2l0aW9uID0gdGFyZ2V0Lm9mZnNldCgpLnRvcDtcbiAgICAgICAgc2V0VGltZW91dChmdW5jdGlvbiAoKSB7XG4gICAgICAgICAgd2luZG93LnNjcm9sbFRvKDAsIHBvc2l0aW9uIC0gaGVhZGVyKTtcbiAgICAgICAgfSwgMzAwKTtcbiAgfVxuXG5cbn1cblxuXG4vKiogPT09PT09PT09PT09PT09PT09PT09PT09XG4gKiDlrp/ooYxcbiAqID09PT09PT09PT09PT09PT09PT09PT09PT09ICovXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcihcbiAgXCJET01Db250ZW50TG9hZGVkXCIsXG4gICgpID0+IHtcbiAgICBmbmNfdGFiKCk7XG4gIH0sXG4gIGZhbHNlXG4pO1xuIiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXS5jYWxsKG1vZHVsZS5leHBvcnRzLCBtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbi8vIGV4cG9zZSB0aGUgbW9kdWxlcyBvYmplY3QgKF9fd2VicGFja19tb2R1bGVzX18pXG5fX3dlYnBhY2tfcmVxdWlyZV9fLm0gPSBfX3dlYnBhY2tfbW9kdWxlc19fO1xuXG4iLCJ2YXIgZGVmZXJyZWQgPSBbXTtcbl9fd2VicGFja19yZXF1aXJlX18uTyA9IChyZXN1bHQsIGNodW5rSWRzLCBmbiwgcHJpb3JpdHkpID0+IHtcblx0aWYoY2h1bmtJZHMpIHtcblx0XHRwcmlvcml0eSA9IHByaW9yaXR5IHx8IDA7XG5cdFx0Zm9yKHZhciBpID0gZGVmZXJyZWQubGVuZ3RoOyBpID4gMCAmJiBkZWZlcnJlZFtpIC0gMV1bMl0gPiBwcmlvcml0eTsgaS0tKSBkZWZlcnJlZFtpXSA9IGRlZmVycmVkW2kgLSAxXTtcblx0XHRkZWZlcnJlZFtpXSA9IFtjaHVua0lkcywgZm4sIHByaW9yaXR5XTtcblx0XHRyZXR1cm47XG5cdH1cblx0dmFyIG5vdEZ1bGZpbGxlZCA9IEluZmluaXR5O1xuXHRmb3IgKHZhciBpID0gMDsgaSA8IGRlZmVycmVkLmxlbmd0aDsgaSsrKSB7XG5cdFx0dmFyIFtjaHVua0lkcywgZm4sIHByaW9yaXR5XSA9IGRlZmVycmVkW2ldO1xuXHRcdHZhciBmdWxmaWxsZWQgPSB0cnVlO1xuXHRcdGZvciAodmFyIGogPSAwOyBqIDwgY2h1bmtJZHMubGVuZ3RoOyBqKyspIHtcblx0XHRcdGlmICgocHJpb3JpdHkgJiAxID09PSAwIHx8IG5vdEZ1bGZpbGxlZCA+PSBwcmlvcml0eSkgJiYgT2JqZWN0LmtleXMoX193ZWJwYWNrX3JlcXVpcmVfXy5PKS5ldmVyeSgoa2V5KSA9PiAoX193ZWJwYWNrX3JlcXVpcmVfXy5PW2tleV0oY2h1bmtJZHNbal0pKSkpIHtcblx0XHRcdFx0Y2h1bmtJZHMuc3BsaWNlKGotLSwgMSk7XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRmdWxmaWxsZWQgPSBmYWxzZTtcblx0XHRcdFx0aWYocHJpb3JpdHkgPCBub3RGdWxmaWxsZWQpIG5vdEZ1bGZpbGxlZCA9IHByaW9yaXR5O1xuXHRcdFx0fVxuXHRcdH1cblx0XHRpZihmdWxmaWxsZWQpIHtcblx0XHRcdGRlZmVycmVkLnNwbGljZShpLS0sIDEpXG5cdFx0XHR2YXIgciA9IGZuKCk7XG5cdFx0XHRpZiAociAhPT0gdW5kZWZpbmVkKSByZXN1bHQgPSByO1xuXHRcdH1cblx0fVxuXHRyZXR1cm4gcmVzdWx0O1xufTsiLCIvLyBnZXREZWZhdWx0RXhwb3J0IGZ1bmN0aW9uIGZvciBjb21wYXRpYmlsaXR5IHdpdGggbm9uLWhhcm1vbnkgbW9kdWxlc1xuX193ZWJwYWNrX3JlcXVpcmVfXy5uID0gKG1vZHVsZSkgPT4ge1xuXHR2YXIgZ2V0dGVyID0gbW9kdWxlICYmIG1vZHVsZS5fX2VzTW9kdWxlID9cblx0XHQoKSA9PiAobW9kdWxlWydkZWZhdWx0J10pIDpcblx0XHQoKSA9PiAobW9kdWxlKTtcblx0X193ZWJwYWNrX3JlcXVpcmVfXy5kKGdldHRlciwgeyBhOiBnZXR0ZXIgfSk7XG5cdHJldHVybiBnZXR0ZXI7XG59OyIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCIvLyBubyBiYXNlVVJJXG5cbi8vIG9iamVjdCB0byBzdG9yZSBsb2FkZWQgYW5kIGxvYWRpbmcgY2h1bmtzXG4vLyB1bmRlZmluZWQgPSBjaHVuayBub3QgbG9hZGVkLCBudWxsID0gY2h1bmsgcHJlbG9hZGVkL3ByZWZldGNoZWRcbi8vIFtyZXNvbHZlLCByZWplY3QsIFByb21pc2VdID0gY2h1bmsgbG9hZGluZywgMCA9IGNodW5rIGxvYWRlZFxudmFyIGluc3RhbGxlZENodW5rcyA9IHtcblx0XCJjb21tb25cIjogMFxufTtcblxuLy8gbm8gY2h1bmsgb24gZGVtYW5kIGxvYWRpbmdcblxuLy8gbm8gcHJlZmV0Y2hpbmdcblxuLy8gbm8gcHJlbG9hZGVkXG5cbi8vIG5vIEhNUlxuXG4vLyBubyBITVIgbWFuaWZlc3RcblxuX193ZWJwYWNrX3JlcXVpcmVfXy5PLmogPSAoY2h1bmtJZCkgPT4gKGluc3RhbGxlZENodW5rc1tjaHVua0lkXSA9PT0gMCk7XG5cbi8vIGluc3RhbGwgYSBKU09OUCBjYWxsYmFjayBmb3IgY2h1bmsgbG9hZGluZ1xudmFyIHdlYnBhY2tKc29ucENhbGxiYWNrID0gKHBhcmVudENodW5rTG9hZGluZ0Z1bmN0aW9uLCBkYXRhKSA9PiB7XG5cdHZhciBbY2h1bmtJZHMsIG1vcmVNb2R1bGVzLCBydW50aW1lXSA9IGRhdGE7XG5cdC8vIGFkZCBcIm1vcmVNb2R1bGVzXCIgdG8gdGhlIG1vZHVsZXMgb2JqZWN0LFxuXHQvLyB0aGVuIGZsYWcgYWxsIFwiY2h1bmtJZHNcIiBhcyBsb2FkZWQgYW5kIGZpcmUgY2FsbGJhY2tcblx0dmFyIG1vZHVsZUlkLCBjaHVua0lkLCBpID0gMDtcblx0aWYoY2h1bmtJZHMuc29tZSgoaWQpID0+IChpbnN0YWxsZWRDaHVua3NbaWRdICE9PSAwKSkpIHtcblx0XHRmb3IobW9kdWxlSWQgaW4gbW9yZU1vZHVsZXMpIHtcblx0XHRcdGlmKF9fd2VicGFja19yZXF1aXJlX18ubyhtb3JlTW9kdWxlcywgbW9kdWxlSWQpKSB7XG5cdFx0XHRcdF9fd2VicGFja19yZXF1aXJlX18ubVttb2R1bGVJZF0gPSBtb3JlTW9kdWxlc1ttb2R1bGVJZF07XG5cdFx0XHR9XG5cdFx0fVxuXHRcdGlmKHJ1bnRpbWUpIHZhciByZXN1bHQgPSBydW50aW1lKF9fd2VicGFja19yZXF1aXJlX18pO1xuXHR9XG5cdGlmKHBhcmVudENodW5rTG9hZGluZ0Z1bmN0aW9uKSBwYXJlbnRDaHVua0xvYWRpbmdGdW5jdGlvbihkYXRhKTtcblx0Zm9yKDtpIDwgY2h1bmtJZHMubGVuZ3RoOyBpKyspIHtcblx0XHRjaHVua0lkID0gY2h1bmtJZHNbaV07XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGluc3RhbGxlZENodW5rcywgY2h1bmtJZCkgJiYgaW5zdGFsbGVkQ2h1bmtzW2NodW5rSWRdKSB7XG5cdFx0XHRpbnN0YWxsZWRDaHVua3NbY2h1bmtJZF1bMF0oKTtcblx0XHR9XG5cdFx0aW5zdGFsbGVkQ2h1bmtzW2NodW5rSWRdID0gMDtcblx0fVxuXHRyZXR1cm4gX193ZWJwYWNrX3JlcXVpcmVfXy5PKHJlc3VsdCk7XG59XG5cbnZhciBjaHVua0xvYWRpbmdHbG9iYWwgPSBnbG9iYWxUaGlzW1wid2VicGFja0NodW5rcHVscG9cIl0gPSBnbG9iYWxUaGlzW1wid2VicGFja0NodW5rcHVscG9cIl0gfHwgW107XG5jaHVua0xvYWRpbmdHbG9iYWwuZm9yRWFjaCh3ZWJwYWNrSnNvbnBDYWxsYmFjay5iaW5kKG51bGwsIDApKTtcbmNodW5rTG9hZGluZ0dsb2JhbC5wdXNoID0gd2VicGFja0pzb25wQ2FsbGJhY2suYmluZChudWxsLCBjaHVua0xvYWRpbmdHbG9iYWwucHVzaC5iaW5kKGNodW5rTG9hZGluZ0dsb2JhbCkpOyIsIiIsIi8vIHN0YXJ0dXBcbi8vIExvYWQgZW50cnkgbW9kdWxlIGFuZCByZXR1cm4gZXhwb3J0c1xuLy8gVGhpcyBlbnRyeSBtb2R1bGUgZGVwZW5kcyBvbiBvdGhlciBsb2FkZWQgY2h1bmtzIGFuZCBleGVjdXRpb24gbmVlZCB0byBiZSBkZWxheWVkXG52YXIgX193ZWJwYWNrX2V4cG9ydHNfXyA9IF9fd2VicGFja19yZXF1aXJlX18uTyh1bmRlZmluZWQsIFtcInZlbmRvclwiXSwgKCkgPT4gKF9fd2VicGFja19yZXF1aXJlX18oXCIuL3NyYy9wdWxwby9hc3NldHMvc2NyaXB0cy9lbnRyeS5qc1wiKSkpXG5fX3dlYnBhY2tfZXhwb3J0c19fID0gX193ZWJwYWNrX3JlcXVpcmVfXy5PKF9fd2VicGFja19leHBvcnRzX18pO1xuIiwiIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9