$(function () {

    // 네비게이션
    $('.headerwrap .nav .sub-menu').each(function () {
        const $menu = $(this);
        const $span = $menu.children('span');
        const $ul = $menu.children('ul');

        if ($ul.length === 0) return;

        let closeTimer = null;

        const open = () => {
            if (closeTimer) clearTimeout(closeTimer);
            $('.headerwrap .nav .sub-menu.is-open').not($menu).removeClass('is-open');

            $menu.addClass('is-open');
        };

        const scheduleClose = () => {
            if (closeTimer) clearTimeout(closeTimer);
            closeTimer = setTimeout(() => {
                $menu.removeClass('is-open');
            }, 120);
        };

        $span.on('mouseenter', open);

        $ul.on('mouseenter', function () {
            if ($menu.hasClass('is-open')) open();
        });

        $span.on('mouseleave', scheduleClose);
        $ul.on('mouseleave', scheduleClose);
    });


    const cursor = document.querySelector(".cursor-click");

    // 마우스 따라다니기
    document.addEventListener("mousemove", (e) => {
        cursor.style.top = e.clientY + "px";
        cursor.style.left = e.clientX + "px";
    });

    // 상품 이미지 위에서만
    document.querySelectorAll("#content .pdt-img").forEach(img => {

        img.addEventListener("mouseenter", () => {
            cursor.classList.add("show");
        });

        img.addEventListener("mouseleave", () => {
            cursor.classList.remove("show");
        });

    });
});