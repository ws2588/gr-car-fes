
/*=================================================
loading
===================================================*/

const textLoader = document.getElementById('myTextLoader');
const loadingScreen = document.getElementById('loading-screen');
const text = "Loading...";

const charDelay = 0.08;
const animationDuration = 0.4;
const loopInterval = 0.5;

let loopTimeoutId = null;

function runTextSequenceAnimation() {
    if (!textLoader) return;
    textLoader.innerHTML = '';

    text.split('').forEach((char, index) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.style.animationName = 'text-appear-animation';
        span.style.animationDuration = `${animationDuration}s`;
        span.style.animationDelay = `${index * charDelay}s`;
        span.style.animationFillMode = 'forwards';
        textLoader.appendChild(span);
    });

    if (loopTimeoutId) clearTimeout(loopTimeoutId);

    const totalSequenceTime = (text.length * charDelay) + animationDuration;
    loopTimeoutId = setTimeout(() => {
        if (loadingScreen && !loadingScreen.classList.contains('loaded')) {
            runTextSequenceAnimation();
        }
    }, (totalSequenceTime + loopInterval) * 1000);
}

if (textLoader) {
    runTextSequenceAnimation();
}

setTimeout(() => {
    if (loadingScreen) {
        loadingScreen.classList.add('loaded');
        clearTimeout(loopTimeoutId);
    }
}, 3000);

// loading ↑↑＝＝＝＝＝＝＝＝＝＝＝＝＝＝

$(function () {
    /*=================================================
    ハンバーガーメニュー
    ===================================================*/
    $(".toggle-btn").on("click", function () {
        $("header").toggleClass("open");
    });

    $(".mask").on("click", function () {
        $("header").removeClass("open");
    });

    $(".header-nav a").on("click", function () {
        $("header").removeClass("open");
    });


    /*=================================================
    スクロール時の画像フェード表示（MV-お問い合わせボタン）
    ===================================================*/
    let pagetop = $(".mv-contact-badge");

    $(window).on('scroll load resize', function () {
        let windowWidth = $(window).width();

        if (windowWidth <= 768) {

            if ($(this).scrollTop() > 300) {
                pagetop.fadeIn();
            } else {
                pagetop.fadeOut();
            }
        } else {

            pagetop.show();
        }
    });

    /*=================================================
    スムーススクロール
    ===================================================*/
    $('a[href^="#"]').click(function () {
        let href = $(this).attr("href");
        let target = $(href == "#" || href == "" ? "html" : href);
        let position = target.offset().top;
        $("html, body").animate({ scrollTop: position }, 600, "swing");
        return false;
    });

    /*=================================================
    PICK UP スライダー
    ===================================================*/
    $(".slide-items").slick({
        arrows: false,
        dots: false,
        centerMode: true,
        centerPadding: "100px",
        slidesToShow: 5,
        autoplay: true,
        autoplaySpeed: 4000,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    centerPadding: "50px",
                    slidesToShow: 1,
                },
            },
        ],
    });


    /*=================================================
    Inview（画面に表示されたタイミングで処理を実行）
    ===================================================*/
    $(window).scroll(function () {
        var classes = ["localfood-inner-left", "localfood-inner-right"];
        var addClasses = ["slide-left", "slide-right"];

        var scroll = $(window).scrollTop();
        var windowHeight = $(window).height();

        for (var i = 0; i < classes.length; i++) {
            $("." + classes[i]).each(function () {
                var target = $(this).offset().top;
                if (scroll > target - windowHeight + 120) {
                    $(this).addClass(addClasses[i]);
                }
            });
        }
    });

    /* ===============================
    kitchencar キッチンカーモーダル
    ================================ */
    $(".kitchencar-content-img").on("click", function () {
        const $modal = $(this).closest("li").find(".kitchencar-modal-overlay");
        $modal.addClass("is-active");
    });

    $(".js-close-kitchencar-modal").on("click", function () {
        $(this).closest(".kitchencar-modal-overlay").removeClass("is-active");
    });

    $(".kitchencar-modal-overlay").on("click", function (e) {
        if ($(e.target).hasClass("kitchencar-modal-overlay")) {
            $(this).removeClass("is-active");
        }
    });

});


/* =============================================
    nightfes スライド *gsap
    ============================================= */

function setupAnimations() {
    if (window.timeline) {
        window.timeline.kill();
    }

    const e = gsap.timeline({
        scrollTrigger: {
            invalidateOnRefresh: true,
            trigger: "#night",
            scrub: 1,
            start: "top 100%",
            end: "bottom 100%"
        },
    });

    window.timeline = e;

    const items = document.querySelectorAll(".nightfes-inner-item");

    items.forEach((item, index) => {
        e.addLabel("item_" + index);
        e.fromTo(
            item,
            { yPercent: 20 },
            { yPercent: 0, delay: 0.5 }
        );
    });

    items.forEach((item, index) => {
        for (var i = 0; items.length - index - 1 > i; i++) {

            const xPropertyValue = window.innerWidth <= 890 ? "0" : `${9 * (i + 5)}px`;
            e.to(
                item,
                {
                    x: xPropertyValue,
                    y: `${-7 * (i + 5)}px`,
                    delay: 0.5
                },
                `item_${i + 1 + index}+=30%`
            );
        }
    });

    return () => {
        tl.kill();
    };
}

window.onload = function () {
    setupAnimations();
    ScrollTrigger.refresh();
};

function refreshAnimation() {
    setTimeout(() => {
        setupAnimations();
        ScrollTrigger.refresh(true);
    }, 200);
}

window.addEventListener('resize', refreshAnimation);
window.addEventListener('orientationchange', refreshAnimation);


/* =============================================
    スクロールに合わせて線を伸ばすアニメーション
    ============================================= */
window.addEventListener('load', () => {
    // const target = document.querySelector('.timetable-list');
    const target = document.querySelector('.scroll-container');
    const lineActive = document.querySelector('.line-active');
    const arrow = document.querySelector('.arrow-head');

    if (!target || !lineActive) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                lineActive.style.width = '100%';
                arrow.style.left = '100%';
            }
        });
    }, {
        threshold: 0.1
    });

    observer.observe(target);
});