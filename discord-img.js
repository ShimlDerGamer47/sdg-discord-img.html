document.addEventListener("DOMContentLoaded", () => {
  try {
    const html = document.documentElement;
    const body = document.body;

    const fontFamilyVar = "--font-family-var";
    const robotoBold = getComputedStyle(html)
      .getPropertyValue(fontFamilyVar)
      .trim();

    const copy = "copy";
    const dragstart = "dragstart";
    const keydown = "keydown";
    const select = "select";

    function bodyPropertyToken() {
      const cssBodyBgColor = getComputedStyle(body)
        .getPropertyValue("background")
        .trim();
      const cssBodyWidth = getComputedStyle(body)
        .getPropertyValue("width")
        .trim();
      const cssBodyHeight = getComputedStyle(body)
        .getPropertyValue("height")
        .trim();
      const cssBodyOverflow = getComputedStyle(body)
        .getPropertyValue("overflow")
        .trim();
      const cssBodyMargin = getComputedStyle(body)
        .getPropertyValue("margin")
        .trim();
      const cssBodyWkUserSelect = getComputedStyle(body)
        .getPropertyValue("-webkit-user-select")
        .trim();
      const cssBodyUserSelect = getComputedStyle(body)
        .getPropertyValue("user-select")
        .trim();
      const cssBodyCursor = getComputedStyle(body)
        .getPropertyValue("cursor")
        .trim();
      const cssPointerEvents = getComputedStyle(body)
        .getPropertyValue("pointer-events")
        .trim();

      const eventDataBank = {
        copyProperty: copy,
        dragstartProperty: dragstart,
        keydownProperty: keydown,
        selectProperty: select,
      };

      const eventArray = [
        eventDataBank.copyProperty,
        eventDataBank.dragstartProperty,
        eventDataBank.keydownProperty,
        eventDataBank.selectProperty,
      ];

      eventArray.forEach((event) => {
        if (!event) return;

        body.addEventListener(event, (e) => e.preventDefault());
      });

      if (robotoBold) {
        Object.assign(body.style, {
          fontFamily: robotoBold,
          background: cssBodyBgColor || "rgb(0, 0, 0)",
          width: cssBodyWidth || "100vw",
          height: cssBodyHeight || "100vh",
          overflow: cssBodyOverflow || "hidden",
          margin: cssBodyMargin || "0px",
          webkitUserSelect: cssBodyWkUserSelect || "none",
          userSelect: cssBodyUserSelect || "none",
          cursor: cssBodyCursor || "default",
          pointerEvents: cssPointerEvents || "none",
        });
      }
    }
    bodyPropertyToken();

    function imgToken() {
      const discordImg =
        document.getElementById("discordImgId") ||
        document.querySelector("#discordImgId");

      const imgElement = document.querySelector("img");
      const dcImg = discordImg || imgElement;
      if (!dcImg) return;

      const eventArray = [copy, dragstart, keydown, select];

      eventArray.forEach((ev) =>
        dcImg.addEventListener(ev, (e) => e.preventDefault())
      );

      Object.assign(dcImg.style, {
        background: "rgba(0, 0, 0, 0)",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "flex",
        alignItems: "center",
        alignContent: "center",
        justifyItems: "center",
        justifyContent: "center",
        border: "none",
        WebkitUserSelect: "none",
        userSelect: "none",
        cursor: "default",
        pointerEvents: "none",
      });

      function debounce(fn, delay = 100) {
        let t;
        return (...args) => {
          clearTimeout(t);
          t = setTimeout(() => fn(...args), delay);
        };
      }

      function gcd(a, b) {
        a = Math.abs(a) | 0;
        b = Math.abs(b) | 0;
        if (!a) return b;
        if (!b) return a;
        while (b) {
          const t = b;
          b = a % b;
          a = t;
        }
        return a;
      }

      function updateImageAspect() {
        try {
          const dpr = window.devicePixelRatio || 1;

          let nW = dcImg.naturalWidth || 0;
          let nH = dcImg.naturalHeight || 0;

          if (!nW || !nH) {
            nW = Math.max(1, Math.floor(dcImg.clientWidth * dpr));
            nH = Math.max(1, Math.floor(dcImg.clientHeight * dpr));
          }

          const div = gcd(nW, nH) || 1;
          const w = Math.floor(nW / div);
          const h = Math.floor(nH / div);

          dcImg.style.aspectRatio = `${w}/${h}`;
        } catch (err) {
          console.error("updateImageAspect Fehler:", err);
        }
      }

      function ensureLoadedThenUpdate() {
        if (dcImg.complete && dcImg.naturalWidth && dcImg.naturalHeight) {
          updateImageAspect();
        } else {
          dcImg.addEventListener(
            "load",
            function onLoad() {
              dcImg.removeEventListener("load", onLoad);
              updateImageAspect();
            },
            { once: true }
          );
          setTimeout(updateImageAspect, 120);
        }
      }

      ensureLoadedThenUpdate();

      const debouncedUpdate = debounce(updateImageAspect, 120);
      window.addEventListener("resize", debouncedUpdate);

      try {
        const ro = new ResizeObserver(debounce(() => updateImageAspect(), 80));
        ro.observe(dcImg);
        dcImg._resizeObserver = ro;
      } catch (e) {}
    }
    imgToken();
  } catch (error) {
    console.error("Fehler:", error);
  }
});
