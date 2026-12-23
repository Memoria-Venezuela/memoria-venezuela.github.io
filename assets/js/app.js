    const MemorialApp = (() => {
      const SVG_NS = "http://www.w3.org/2000/svg";
      const CASES_DATA_URL = new URL("../../data/cases.json", document.currentScript.src);
      const FILTER_STORAGE_KEY = "memorial_quinta_republica_filters_v1";
      const A11Y_STORAGE_KEY = "memorial_quinta_republica_a1y_v1";
      const LANG_STORAGE_KEY = "memorial_quinta_republica_lang_v1";
      const HERO_BANNER_SRC = "https://upload.wikimedia.org/wikipedia/commons/3/32/Manifestaci%C3%B3n_pidiendo_el_env%C3%ADo_de_ayuda_humanitaria_a_Venezuela_en_Caracas_26.jpg";
      const PLACEHOLDER_PHOTO_SRC = "https://upload.wikimedia.org/wikipedia/commons/4/4d/Blank_man_placeholder.svg";
      const ALLOWED_PHOTO_HOSTS = new Set(["upload.wikimedia.org"]);

      const MONTHS_ES = [
        "enero", "febrero", "marzo", "abril", "mayo", "junio",
        "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
      ];
      const MONTHS_EN = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];

      const PARTICLES_ES = new Set(["de", "del", "la", "las", "los", "y"]);

      const VENEZUELA_STATES = [
        "Amazonas", "Anzoátegui", "Apure", "Aragua", "Barinas", "Bolívar",
        "Carabobo", "Cojedes", "Delta Amacuro", "Dependencias Federales",
        "Distrito Capital", "Falcón", "Guárico", "Lara", "Mérida", "Miranda",
        "Monagas", "Nueva Esparta", "Portuguesa", "Sucre", "Táchira",
        "Trujillo", "Vargas", "Yaracuy", "Zulia"
      ];

      const ORDER_OPTIONS_ES = [
        { value: "relevancia", label: "Relevancia (cuando hay búsqueda)" },
        { value: "nombre", label: "Alfabético (A–Z)" },
        { value: "fecha-asc", label: "Cronológico (antiguo a reciente)" },
        { value: "fecha-desc", label: "Cronológico (reciente a antiguo)" }
      ];

      const ORDER_OPTIONS_EN = [
        { value: "relevancia", label: "Relevance (when searching)" },
        { value: "nombre", label: "Alphabetical (A–Z)" },
        { value: "fecha-asc", label: "Chronological (oldest first)" },
        { value: "fecha-desc", label: "Chronological (newest first)" }
      ];

      const I18N = {
        es: {
          htmlLang: "es",
          titleMain: "Memorial Digital de las Víctimas de la Quinta República",
          titleAbout: "Acerca del sitio — Memorial Digital de las Víctimas de la Quinta República",
          skipLink: "Saltar al contenido principal",
          brandTitle: "Ir al principio del memorial",
          brandText: "Memorial Digital de las Víctimas de la Quinta República",
          langAria: "Seleccionar idioma",
          a11yAria: "Funciones de accesibilidad",
          a11yTitle: "Accesibilidad",
          a11yLargeText: "Texto ampliado",
          a11yHighContrast: "Mayor contraste",
          a11yUnderlineLinks: "Subrayar enlaces",
          a11yReducedMotion: "Reducir movimiento",
          a11yReset: "Restablecer ajustes",
          yes: "Sí",
          no: "No",
          menuAria: "Menú general",
          menuHome: "Memorial",
          menuAbout: "Acerca del sitio",
          bannerLoading: "Cargando fotografía del archivo…",
          bannerRetry: "Reintentar",
          bannerError: "No se pudo cargar la fotografía del archivo.",
          searchAria: "Buscar y filtrar (atajo: / o Ctrl+K)",
          searchLabel: "Búsqueda",
          searchPlaceholder: 'Ej. "Juan Pablo", 2014-2019, 2010s o fuente:CIDH',
          clearSearchAria: "Borrar búsqueda",
          searchInfoAria: "Información técnica de búsqueda",
          searchInfoHtml: '<strong>El buscador soporta:</strong><br>• Frases entre comillas<br>• Rangos (2014-2019)<br>• Décadas (2010s)<br>• Prefijos "fuente:" y "estado:" ⤵️<br>(Coincidencia exacta de estado)<br><br>Los prefijos "ano:", "desde:" y "hasta:" evalúan fallecimiento; Rangos y Décadas revisan nacimiento o fallecimiento.<br><br>Atajo: / o Ctrl+K',
          stateLabel: "Estado",
          allStates: "Todos los estados",
          stateFilterPlaceholder: "Filtrar estado...",
          orderLabel: "Orden",
          applyBtn: "Aplicar",
          clearBtn: "Limpiar",
          pedestal: "Seleccione un nombre para abrir su ficha.",
          emptyShaft: "Sin inscripciones para este criterio de búsqueda.",
          resetFilters: "Restablecer filtros",
          aboutTitle: "Acerca del sitio",
          aboutBack: "← Volver al principio",
          aboutP1: "Este memorial busca documentar de forma integral a las personas fallecidas bajo responsabilidad directa del Estado venezolano —mediante represión, negligencia y otros mecanismos de coacción— durante el período de la crisis sociopolítica y económica desde 1999 hasta la actualidad, como ejercicio de memoria histórica y dignidad cívica para con la nación venezolana y el mundo libre.",
          aboutP2: "El proyecto fue impulsado de manera anónima por estudiantes de la Facultad de Ciencias Jurídicas y Políticas de la Universidad de Los Andes (FACIJUP • ULA) en Mérida, Venezuela. Carece de fines de lucro y no recibe respaldo económico, editorial y político de partidos, organizaciones no gubernamentales, particulares, instituciones ni entidades externas y/o internas.",
          aboutPrivacyHtml: "Esta plataforma recae en la jurisdicción de normativa de privacidad en la que su servidor de alojamiento se rige (California Privacy Act), por ende, no recopila la sig. información:<br><br>• Datos personales<br>• Cookies de seguimiento<br>• Telemetría",
          aboutReqTitle: "Solicitud de registros",
          aboutReqIntro: "Para proponer la inclusión o revisión de un caso, se pide favorablemente aportar la mayoría posible de los siguientes datos básicos:",
          reqItems: [
            "Nombre(s) y apellido(s)",
            "Fecha y lugar de nacimiento/defunción",
            "Fotografía de la persona",
            "Documentación y/o reportes verificables"
          ],
          aboutSendHtml: 'Envíe los antecedentes verificados a éste correo descentralizado <a class="submission-email" href="mailto:timorsapientia@proton.me?subject=Registro%20de%20V%C3%ADctima">timorsapientia@proton.me</a>; luego indique en el asunto: &laquo;Registro de Víctima&raquo;.',
          aboutSafety: "Por seguridad y resguardo, no incluya información sensible ni datos de contacto propios o de terceros —como domicilios, centros de trabajo, documentos de identidad o referencias familiares—; limite el envío exclusivamente a los cuatro puntos señalados.",
          footer: "De venezolanos por su país.",
          birthLabel: "Nacimiento",
          deathLabel: "Fallecimiento",
          verificationLabel: "VERIFICACIÓN",
          noSource: "No especificada",
          closeCardAria: "Cerrar ficha",
          metricsPrefix: "Décadas",
          sourcesPrefix: "Fuentes",
          warningsPrefix: "Avisos"
        },
        en: {
          htmlLang: "en",
          titleMain: "Digital Memorial of the Victims of the Fifth Republic",
          titleAbout: "About the Site — Digital Memorial of the Victims of the Fifth Republic",
          skipLink: "Skip to main content",
          brandTitle: "Go to the beginning of the memorial",
          brandText: "Digital Memorial of the Victims of the Fifth Republic",
          langAria: "Select language",
          a11yAria: "Accessibility features",
          a11yTitle: "Accessibility",
          a11yLargeText: "Larger text",
          a11yHighContrast: "Higher contrast",
          a11yUnderlineLinks: "Underline links",
          a11yReducedMotion: "Reduce motion",
          a11yReset: "Reset settings",
          yes: "Yes",
          no: "No",
          menuAria: "General menu",
          menuHome: "Memorial",
          menuAbout: "About the site",
          bannerLoading: "Loading archive photograph…",
          bannerRetry: "Retry",
          bannerError: "Unable to load the archive photograph.",
          searchAria: "Search and filter (shortcut: / or Ctrl+K)",
          searchLabel: "Search",
          searchPlaceholder: 'E.g. "Juan Pablo", 2014-2019, 2010s or fuente:CIDH',
          clearSearchAria: "Clear search",
          searchInfoAria: "Technical search information",
          searchInfoHtml: '<strong>Search supports:</strong><br>• Quoted phrases<br>• Ranges (2014-2019)<br>• Decades (2010s)<br>• "fuente:" and "estado:" prefixes ⤵️<br>(Exact state match)<br><br>"ano:", "desde:", and "hasta:" evaluate death; Ranges and Decades check birth or death.<br><br>Shortcut: / or Ctrl+K',
          stateLabel: "State",
          allStates: "All states",
          stateFilterPlaceholder: "Filter state...",
          orderLabel: "Sort",
          applyBtn: "Apply",
          clearBtn: "Clear",
          pedestal: "Select a name to open its record.",
          emptyShaft: "No entries match this search criteria.",
          resetFilters: "Reset filters",
          aboutTitle: "About the site",
          aboutBack: "← Back to top",
          aboutP1: "This memorial seeks to comprehensively document individuals who died under the direct responsibility of the Venezuelan state —through repression, negligence, and other mechanisms of coercion— during the sociopolitical and economic crisis from 1999 to the present, as an act of historical memory and civic dignity for Venezuela and the free world.",
          aboutP2: "The project was anonymously initiated by students of the Faculty of Legal and Political Sciences of the University of Los Andes (FACIJUP • ULA) in Mérida, Venezuela. It is non-profit and receives no financial, editorial, or political backing from parties, NGOs, individuals, institutions, or external/internal entities.",
          aboutPrivacyHtml: "This platform falls under the privacy jurisdiction of its hosting server (California Privacy Act), and therefore does not collect:<br><br>• Personal data<br>• Tracking cookies<br>• Telemetry",
          aboutReqTitle: "Record submissions",
          aboutReqIntro: "To propose adding or reviewing a case, please provide as many of the following basic details as possible:",
          reqItems: [
            "Full name(s)",
            "Date and place of birth/death",
            "Photograph of the person",
            "Verifiable documentation and/or reports"
          ],
          aboutSendHtml: 'Send verified records to <a class="submission-email" href="mailto:timorsapientia@proton.me?subject=Registro%20de%20V%C3%ADctima">timorsapientia@proton.me</a> with the subject: &laquo;Registro de Víctima&raquo;.',
          aboutSafety: "For safety and protection, do not include sensitive information or personal/third-party contact data —such as addresses, workplaces, ID numbers, or family references—; limit submissions strictly to the four items listed above.",
          footer: "From Venezuelans for their country.",
          birthLabel: "Birth",
          deathLabel: "Death",
          verificationLabel: "VERIFICATION",
          noSource: "Unspecified",
          closeCardAria: "Close record",
          metricsPrefix: "Decades",
          sourcesPrefix: "Sources",
          warningsPrefix: "Warnings"
        }
      };

      const DEFAULT_STATE = {
        q: "",
        estado: "",
        orden: "nombre",
        caso: null
      };

      const DEFAULT_A11Y = {
        largeText: false,
        highContrast: false,
        underlineLinks: false,
        reducedMotion: false
      };

      let CASES = [];
      let validationWarnings = 0;

      const dom = {
        skipLink: document.getElementById("skip-to-content"),
        main: document.getElementById("main-content"),
        header: document.getElementById("site-header"),
        brandRibbon: document.querySelector(".brand-ribbon"),
        brandHomeLink: document.getElementById("brand-home-link"),
        brandTitleText: document.getElementById("brand-title-text"),
        langToggle: document.getElementById("lang-toggle"),
        langCurrentIso: document.getElementById("lang-current-iso"),
        langPopover: document.getElementById("lang-popover"),
        heroBanner: document.getElementById("hero-banner"),
        heroBannerImg: document.getElementById("hero-banner-img"),
        heroBannerStatus: document.getElementById("hero-banner-status"),
        heroBannerStatusText: document.getElementById("hero-banner-status-text"),
        heroBannerRetry: document.getElementById("hero-banner-retry"),
        memorialView: document.getElementById("memorial-view"),
        acercaView: document.getElementById("acerca-view"),
        acercaTitle: document.getElementById("acerca-title"),
        aboutBackLink: document.getElementById("about-back-link"),
        aboutBackLabel: document.getElementById("about-back-label"),
        aboutBody: document.getElementById("about-body"),
        aboutReqTitle: document.getElementById("requisitos-title"),
        aboutReqIntro: document.getElementById("about-req-intro"),
        aboutReqList: document.getElementById("about-req-list"),
        aboutSendCopy: document.getElementById("about-send-copy"),
        aboutSafetyCopy: document.getElementById("about-safety-copy"),
        pedestalText: document.getElementById("pedestal-text"),
        siteFooter: document.getElementById("site-footer"),
        ensemble: document.getElementById("monumento"),
        counterText: document.getElementById("counter-text"),
        shaft: document.getElementById("shaft"),
        shaftOutline: document.getElementById("shaft-outline"),
        shaftOutlinePath: document.getElementById("shaft-outline-path"),
        dossierPanel: document.getElementById("fichas-abiertas"),
        a11yToggle: document.getElementById("a11y-toggle"),
        a11yPopover: document.getElementById("a11y-popover"),
        a11yTitle: document.getElementById("a11y-title"),
        a11yLargeText: document.getElementById("a11y-large-text"),
        a11yHighContrast: document.getElementById("a11y-high-contrast"),
        a11yUnderlineLinks: document.getElementById("a11y-underline-links"),
        a11yReducedMotion: document.getElementById("a11y-reduced-motion"),
        a11yReset: document.getElementById("a11y-reset"),
        searchTriggerWrap: document.getElementById("search-trigger-wrap"),
        searchToggle: document.getElementById("search-toggle"),
        searchDrawer: document.getElementById("search-drawer"),
        searchQLab: document.getElementById("search-q-label"),
        searchInfoCopy: document.getElementById("search-info-copy"),
        estadoLabel: document.getElementById("estado-label"),
        ordenLabel: document.getElementById("orden-label"),
        globalMenuToggle: document.getElementById("global-menu-toggle"),
        globalMenuPopover: document.getElementById("global-menu-popover"),
        menuHomeLink: document.getElementById("menu-home-link"),
        menuHomeLabel: document.getElementById("menu-home-label"),
        menuAboutLink: document.getElementById("menu-about-link"),
        menuAboutLabel: document.getElementById("menu-about-label"),
        q: document.getElementById("q"),
        btnClearQ: document.getElementById("btn-clear-q"),
        btnSearchInfo: document.getElementById("btn-search-info"),
        searchInfoPopover: document.getElementById("search-info-popover"),
        stateMenu: document.getElementById("state-menu"),
        stateMenuToggle: document.getElementById("state-menu-toggle"),
        stateMenuValue: document.getElementById("state-menu-value"),
        stateMenuPanel: document.getElementById("state-menu-panel"),
        stateMenuFilter: document.getElementById("state-menu-filter"),
        stateMenuList: document.getElementById("state-menu-list"),
        orderMenu: document.getElementById("order-menu"),
        orderMenuToggle: document.getElementById("order-menu-toggle"),
        orderMenuValue: document.getElementById("order-menu-value"),
        orderMenuPanel: document.getElementById("order-menu-panel"),
        orderMenuList: document.getElementById("order-menu-list"),
        popoverCount: document.getElementById("popover-count"),
        searchStatus: document.getElementById("search-status"),
        searchMetrics: document.getElementById("search-metrics"),
        activeChipsWrap: document.getElementById("active-chips-wrap"),
        activeChips: document.getElementById("active-chips"),
        btnClear: document.getElementById("btn-clear"),
        btnApply: document.getElementById("btn-apply")
      };

      const DomUtils = {
        createSvgElement(tag, attrs = {}, children = []) {
          const el = document.createElementNS(SVG_NS, tag);
          for (const [k, v] of Object.entries(attrs)) {
            el.setAttribute(k, String(v));
          }
          for (const child of children) {
            el.appendChild(child);
          }
          return el;
        },

        buildCloseIcon() {
          return this.createSvgElement("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }, [
            this.createSvgElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
            this.createSvgElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
          ]);
        },

        buildRibbonFallbackIcon() {
          const span = document.createElement("span");
          span.className = "brand-ribbon-fallback";
          span.setAttribute("aria-hidden", "true");
          const svg = this.createSvgElement("svg", { viewBox: "0 0 24 32" }, [
            this.createSvgElement("path", {
              d: "M12 2C8.7 2 6 4.7 6 8c0 2.5 1.3 5.7 3 9.4L5.2 28.5l3.5 1.5L12 21.8l3.3 8.2 3.5-1.5L15 17.4c1.7-3.7 3-6.9 3-9.4 0-3.3-2.7-6-6-6zm0 3.4c1.4 0 2.6 1.2 2.6 2.6 0 1.8-.9 4.3-2.6 7.8-1.7-3.5-2.6-6-2.6-7.8 0-1.4 1.2-2.6 2.6-2.6z"
            })
          ]);
          span.appendChild(svg);
          return span;
        },

        buildMediaFallbackIcon() {
          return this.createSvgElement(
            "svg",
            { class: "wiki-fallback-icon", viewBox: "0 0 24 24", "aria-hidden": "true" },
            [
              this.createSvgElement("rect", { x: "3", y: "4", width: "18", height: "16", rx: "1.5" }),
              this.createSvgElement("circle", { cx: "8.5", cy: "9.5", r: "1.5" }),
              this.createSvgElement("polyline", { points: "21 16 16 11 5 20" }),
              this.createSvgElement("line", { x1: "3", y1: "4", x2: "21", y2: "20" })
            ]
          );
        },

        isMediaTarget(target) {
          if (!(target instanceof Element)) return false;
          return Boolean(target.closest("img, svg"));
        },

        isEditableTarget(target) {
          if (!(target instanceof Element)) return false;
          return Boolean(
            target.closest("input, textarea, select, [contenteditable='true'], [contenteditable='']")
          );
        },

        getFocusableElements(container) {
          if (!container) return [];
          const selector = [
            "a[href]",
            "button:not([disabled])",
            "input:not([disabled])",
            "select:not([disabled])",
            "textarea:not([disabled])",
            "[tabindex]:not([tabindex='-1'])"
          ].join(",");
          return [...container.querySelectorAll(selector)].filter((el) => {
            if (el.closest("[hidden]")) return false;
            const style = window.getComputedStyle(el);
            return style.display !== "none" && style.visibility !== "hidden";
          });
        }
      };

      const MediaLoader = {
        nextToken: 0,
        load({
          container,
          img,
          statusEl,
          statusTextEl,
          retryBtn,
          src,
          alt = "",
          loadedClass = "is-loaded",
          loadingClass = "is-loading",
          loadingText = "Cargando fotografía del archivo…",
          retryText = "Reintentando carga de fotografía…",
          errorText = "No se pudo cargar la fotografía del archivo.",
          timeoutMs = 7000,
          maxAutoRetries = 1,
          retryDelayMs = 900,
          attempt = 0,
          onAttemptChange = null
        }) {
          if (!container || !img || !statusEl || !statusTextEl) return { retry: () => {}, cancel: () => {} };

          let timeoutId = null;
          let autoRetryId = null;
          let settled = false;
          let cancelled = false;
          let currentImg = img;
          let activeToken = 0;
          let autoRetriesUsed = 0;

          const clearTimers = () => {
            if (timeoutId !== null) {
              clearTimeout(timeoutId);
              timeoutId = null;
            }
            if (autoRetryId !== null) {
              clearTimeout(autoRetryId);
              autoRetryId = null;
            }
          };

          const detachImage = (targetImg) => {
            if (!targetImg) return;
            targetImg.onload = null;
            targetImg.onerror = null;
            try {
              targetImg.removeAttribute("src");
              targetImg.src = "";
            } catch {
              // Ignorar si el nodo ya fue desconectado.
            }
          };

          const setStatus = (mode, message = "") => {
            if (cancelled) return;
            container.classList.toggle(loadedClass, mode === "loaded");
            statusEl.classList.toggle(loadingClass, mode === "loading");
            statusTextEl.textContent = message;
            if (retryBtn) {
              retryBtn.hidden = mode !== "error";
            }
          };

          const showError = (token) => {
            if (settled || cancelled || token !== activeToken) return;
            settled = true;
            clearTimers();
            detachImage(currentImg);
            const children = [DomUtils.buildMediaFallbackIcon(), statusTextEl];
            if (retryBtn) children.push(retryBtn);
            statusEl.replaceChildren(...children);
            setStatus("error", errorText);
          };

          const scheduleOrShowError = (token, isManualRetry) => {
            if (settled || cancelled || token !== activeToken) return;
            clearTimers();
            const online = typeof navigator === "undefined" || navigator.onLine !== false;
            if (online && autoRetriesUsed < maxAutoRetries) {
              autoRetriesUsed += 1;
              setStatus("loading", retryText);
              const cacheBustSrc = src.includes("?")
                ? `${src}&_retry=${token}_${autoRetriesUsed}`
                : `${src}?_retry=${token}_${autoRetriesUsed}`;
              autoRetryId = setTimeout(() => {
                autoRetryId = null;
                runLoad({ isRetry: true, overrideSrc: cacheBustSrc });
              }, retryDelayMs);
              return;
            }
            showError(token);
          };

          const runLoad = ({ isRetry = false, overrideSrc = null } = {}) => {
            if (cancelled) return;
            settled = false;
            clearTimers();
            activeToken = ++MediaLoader.nextToken;
            const token = activeToken;

            const isManualRetry = isRetry && overrideSrc === null;
            if (isManualRetry) {
              autoRetriesUsed = 0;
            }

            const nextAttempt = attempt + (isRetry ? 1 : 0);
            attempt = nextAttempt;
            if (typeof onAttemptChange === "function") {
              onAttemptChange(nextAttempt);
            }

            const targetSrc = overrideSrc || src;
            const sameSrcAlreadyReady =
              !overrideSrc &&
              currentImg.getAttribute("src") === targetSrc &&
              currentImg.complete &&
              currentImg.naturalWidth > 0;

            if (sameSrcAlreadyReady) {
              currentImg.alt = alt;
              settled = true;
              setStatus("loaded");
              return;
            }

            setStatus("loading", isRetry ? retryText : loadingText);

            const freshImg = currentImg.cloneNode(false);
            freshImg.alt = alt;
            freshImg.decoding = "async";
            freshImg.referrerPolicy = "no-referrer";

            const onLoad = () => {
              if (settled || cancelled || token !== activeToken) return;
              settled = true;
              clearTimers();
              const finishLoad = () => {
                if (cancelled || token !== activeToken) return;
                setStatus("loaded");
              };
              if (typeof freshImg.decode === "function") {
                freshImg.decode().then(finishLoad, finishLoad);
              } else {
                finishLoad();
              }
            };

            const onError = () => {
              scheduleOrShowError(token, isManualRetry);
            };

            freshImg.addEventListener("load", onLoad, { once: true });
            freshImg.addEventListener("error", onError, { once: true });

            detachImage(currentImg);
            currentImg.replaceWith(freshImg);
            currentImg = freshImg;

            if (retryBtn && !retryBtn.dataset.bound) {
              retryBtn.dataset.bound = "1";
              retryBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                runLoad({ isRetry: true });
              });
            }

            timeoutId = setTimeout(() => {
              scheduleOrShowError(token, false);
            }, timeoutMs);

            currentImg.src = targetSrc;

            if (currentImg.complete && currentImg.naturalWidth > 0) {
              onLoad();
            }
          };

          runLoad({ isRetry: false });
          return {
            retry: () => runLoad({ isRetry: true }),
            cancel: () => {
              if (cancelled) return;
              cancelled = true;
              settled = true;
              activeToken = 0;
              clearTimers();
              detachImage(currentImg);
            }
          };
        }
      };

      const TextUtils = {
        normalize(value) {
          return (value || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/\s+/g, " ")
            .trim();
        },

        levenshtein(a, b) {
          if (a === b) return 0;
          const m = a.length;
          const n = b.length;
          if (!m) return n;
          if (!n) return m;
          const dp = Array.from({ length: m + 1 }, (_, i) => i);
          for (let j = 1; j <= n; j++) {
            let prev = dp[0];
            dp[0] = j;
            for (let i = 1; i <= m; i++) {
              const temp = dp[i];
              const cost = a[i - 1] === b[j - 1] ? 0 : 1;
              dp[i] = Math.min(dp[i] + 1, dp[i - 1] + 1, prev + cost);
              prev = temp;
            }
          }
          return dp[m];
        },

        fuzzyTokenMatch(token, words) {
          if (!token) return { matched: false, score: 0, fuzzy: false };
          if (PARTICLES_ES.has(token)) {
            const hit = words.includes(token);
            return { matched: hit, score: hit ? 2 : 0, fuzzy: false };
          }
          for (const w of words) {
            if (w === token) return { matched: true, score: 14, fuzzy: false };
            if (w.startsWith(token)) return { matched: true, score: 11, fuzzy: false };
            if (token.length >= 3 && w.includes(token)) return { matched: true, score: 9, fuzzy: false };
          }
          if (token.length >= 4) {
            const maxDist = token.length >= 7 ? 2 : 1;
            for (const w of words) {
              if (Math.abs(w.length - token.length) > maxDist) continue;
              const dist = this.levenshtein(token, w);
              if (dist <= maxDist) {
                return { matched: true, score: 6 - dist, fuzzy: true };
              }
            }
          }
          return { matched: false, score: 0, fuzzy: false };
        },

        buildHighlightFragment(text, terms) {
          const frag = document.createDocumentFragment();
          const rawText = String(text || "");
          if (!rawText || !terms.length) {
            frag.appendChild(document.createTextNode(rawText));
            return frag;
          }

          const cleanTerms = [...new Set(
            terms
              .map((t) => this.normalize(t))
              .filter((t) => t.length >= 2 && !PARTICLES_ES.has(t))
          )];
          if (!cleanTerms.length) {
            frag.appendChild(document.createTextNode(rawText));
            return frag;
          }

          const normText = this.normalize(rawText);
          const ranges = [];

          for (const term of cleanTerms) {
            let idx = normText.indexOf(term);
            while (idx !== -1) {
              ranges.push([idx, idx + term.length]);
              idx = normText.indexOf(term, idx + 1);
            }
          }

          if (!ranges.length) {
            frag.appendChild(document.createTextNode(rawText));
            return frag;
          }

          ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
          const merged = [ranges[0]];
          for (let i = 1; i < ranges.length; i++) {
            const prev = merged[merged.length - 1];
            const curr = ranges[i];
            if (curr[0] <= prev[1]) {
              prev[1] = Math.max(prev[1], curr[1]);
            } else {
              merged.push(curr);
            }
          }

          let cursor = 0;
          for (const [start, end] of merged) {
            if (start > cursor) {
              frag.appendChild(document.createTextNode(rawText.slice(cursor, start)));
            }
            const mark = document.createElement("mark");
            mark.className = "search-mark";
            mark.textContent = rawText.slice(start, end);
            frag.appendChild(mark);
            cursor = end;
          }
          if (cursor < rawText.length) {
            frag.appendChild(document.createTextNode(rawText.slice(cursor)));
          }
          return frag;
        }
      };

      const DateUtils = {
        parseIsoParts(value) {
          const raw = (value || "").trim();
          if (!raw) return null;

          let m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
          if (m) {
            const year = Number(m[1]);
            const month = Number(m[2]);
            const day = Number(m[3]);
            const check = new Date(Date.UTC(year, month - 1, day));
            const validCalendar =
              check.getUTCFullYear() === year &&
              check.getUTCMonth() === month - 1 &&
              check.getUTCDate() === day;
            if (validCalendar) return { precision: "day", year, month, day, raw };
          }

          m = /^(\d{4})-(\d{2})$/.exec(raw);
          if (m) {
            const year = Number(m[1]);
            const month = Number(m[2]);
            if (month >= 1 && month <= 12) {
              return { precision: "month", year, month, day: null, raw };
            }
          }

          m = /^(\d{4})$/.exec(raw);
          if (m) {
            return { precision: "year", year: Number(m[1]), month: null, day: null, raw };
          }

          return { precision: "raw", year: null, month: null, day: null, raw };
        },

        isValidIsoDate(value) {
          const parts = this.parseIsoParts(value);
          return Boolean(parts && parts.precision !== "raw");
        },

        formatFull(value, lang = currentLang) {
          const parts = this.parseIsoParts(value);
          if (!parts) return "—";
          const months = lang === "en" ? MONTHS_EN : MONTHS_ES;
          if (parts.precision === "day") {
            return lang === "en"
              ? `${months[parts.month - 1]} ${parts.day}, ${parts.year}`
              : `${parts.day} de ${months[parts.month - 1]} de ${parts.year}`;
          }
          if (parts.precision === "month") {
            return lang === "en"
              ? `${months[parts.month - 1]} ${parts.year}`
              : `${months[parts.month - 1]} de ${parts.year}`;
          }
          if (parts.precision === "year") {
            return String(parts.year);
          }
          return parts.raw;
        },

        ageAtDeath(birth, death) {
          const b = this.parseIsoParts(birth);
          const d = this.parseIsoParts(death);
          if (!b || !d || b.year === null || d.year === null) return "";
          let age = d.year - b.year;
          if (b.month !== null && d.month !== null) {
            if (d.month < b.month || (d.month === b.month && b.day !== null && d.day !== null && d.day < b.day)) {
              age -= 1;
            }
          }
          if (age < 0 || age > 130) return "";
          return currentLang === "en" ? `${age} years old` : `${age} años`;
        },

        yearOf(value) {
          const parts = this.parseIsoParts(value);
          return parts && parts.year !== null ? String(parts.year) : "—";
        },

        toNumericKey(value, bound = "start") {
          const parts = this.parseIsoParts(value);
          if (!parts || parts.year === null) return null;
          const m = parts.month ?? (bound === "end" ? 12 : 1);
          const d = parts.day ?? (bound === "end" ? 31 : 1);
          return parts.year * 10000 + m * 100 + d;
        },

        compareChrono(a, b) {
          const ka = this.toNumericKey(a, "start") ?? Number.MAX_SAFE_INTEGER;
          const kb = this.toNumericKey(b, "start") ?? Number.MAX_SAFE_INTEGER;
          if (ka !== kb) return ka - kb;
          return (a || "").localeCompare(b || "");
        }
      };

      const QueryParser = {
        tokenize(rawQuery) {
          const tokens = [];
          let i = 0;
          const len = rawQuery.length;

          while (i < len) {
            while (i < len && /\s/.test(rawQuery[i])) i++;
            if (i >= len) break;

            let field = "";
            let rawField = "";
            const colonIdx = rawQuery.slice(i).search(/^(?:[a-zA-Z]+):/);
            if (colonIdx === 0) {
              const match = /^([a-zA-Z]+):/.exec(rawQuery.slice(i));
              rawField = match[1];
              field = TextUtils.normalize(rawField);
              i += match[0].length;
            }

            let value = "";
            let quoted = false;
            const startToken = i;
            if (rawQuery[i] === '"') {
              quoted = true;
              i++;
              while (i < len) {
                if (rawQuery[i] === "\\" && i + 1 < len) {
                  value += rawQuery[i + 1];
                  i += 2;
                } else if (rawQuery[i] === '"') {
                  i++;
                  break;
                } else {
                  value += rawQuery[i];
                  i++;
                }
              }
            } else {
              const start = i;
              while (i < len && !/\s/.test(rawQuery[i])) i++;
              value = rawQuery.slice(start, i);
            }

            const rawSpan = rawQuery.slice(rawField ? startToken - rawField.length - 1 : startToken, i);
            tokens.push({ field, rawField, value, quoted, rawSpan });
          }
          return tokens;
        },

        rebuildQuery(items, keepPredicate) {
          return items
            .filter(keepPredicate)
            .map((item) => {
              if (item.rawSpan) return item.rawSpan;
              const formattedVal = item.quoted || /\s/.test(item.value) ? `"${item.value.replace(/"/g, '\\"')}"` : item.value;
              const prefix = item.rawField || item.field;
              return prefix ? `${prefix}:${formattedVal}` : formattedVal;
            })
            .join(" ")
            .trim();
        },

        parse(rawQuery) {
          const input = (rawQuery || "").trim();
          const query = {
            phrases: [],
            tokens: [],
            years: [],
            yearRanges: [],
            fromRaw: "",
            toRaw: "",
            fromKey: null,
            toKey: null,
            sources: [],
            states: []
          };
          if (!input) return query;

          const items = this.tokenize(input);
          for (const item of items) {
            const value = item.value.trim();
            const normValue = TextUtils.normalize(value);
            if (!normValue) continue;

            if (item.field === "ano" || item.field === "anio" || item.field === "year") {
              if (/^\d{4}$/.test(normValue)) query.years.push(Number(normValue));
              else query.tokens.push(normValue);
            } else if (item.field === "desde" || item.field === "from") {
              const key = DateUtils.toNumericKey(normValue, "start");
              if (key !== null) {
                query.fromKey = key;
                query.fromRaw = value;
              }
            } else if (item.field === "hasta" || item.field === "to") {
              const key = DateUtils.toNumericKey(normValue, "end");
              if (key !== null) {
                query.toKey = key;
                query.toRaw = value;
              }
            } else if (item.field === "fuente" || item.field === "source") {
              query.sources.push(normValue);
            } else if (item.field === "estado" || item.field === "state") {
              query.states.push(value);
            } else if (item.quoted) {
              query.phrases.push(normValue);
            } else {
              const decadeMatch = /^(\d{4})s$/.exec(normValue);
              const rangeMatch = /^(\d{4})\s*[-–—]\s*(\d{4})$/.exec(normValue);
              if (decadeMatch) {
                const startY = Number(decadeMatch[1]);
                query.yearRanges.push({
                  start: startY,
                  end: startY + 9,
                  startKey: startY * 10000 + 101,
                  endKey: (startY + 9) * 10000 + 1231,
                  label: `${startY}s`
                });
              } else if (rangeMatch) {
                const a = Number(rangeMatch[1]);
                const b = Number(rangeMatch[2]);
                const minY = Math.min(a, b);
                const maxY = Math.max(a, b);
                query.yearRanges.push({
                  start: minY,
                  end: maxY,
                  startKey: minY * 10000 + 101,
                  endKey: maxY * 10000 + 1231,
                  label: `${a}-${b}`
                });
              } else {
                query.tokens.push(normValue);
              }
            }
          }
          return query;
        },

        removeFieldFromQuery(rawQuery, fieldName, exactValue = null) {
          const targetField = TextUtils.normalize(fieldName);
          const targetVal = exactValue ? TextUtils.normalize(exactValue) : null;
          const items = this.tokenize(rawQuery || "");
          return this.rebuildQuery(items, (item) => {
            if (item.field !== targetField) return true;
            if (!targetVal) return false;
            return TextUtils.normalize(item.value) !== targetVal;
          });
        },

        removePhraseOrRange(rawQuery, targetNorm) {
          const items = this.tokenize(rawQuery || "");
          return this.rebuildQuery(items, (item) => {
            if (item.field) return true;
            return TextUtils.normalize(item.value) !== targetNorm;
          });
        },

        highlightTerms(parsed) {
          return [...parsed.phrases, ...parsed.tokens, ...parsed.years.map(String), ...parsed.sources];
        }
      };

      const Catalog = {
        indexCache: new WeakMap(),
        stateLookupCache: null,
        statesCache: null,
        stateCountsCache: null,

        invalidateCaches() {
          this.stateLookupCache = null;
          this.statesCache = null;
          this.stateCountsCache = null;
        },

        recordWarning(message, detail = "") {
          validationWarnings += 1;
          if (detail) console.warn(message, detail);
          else console.warn(message);
        },

        async loadRawCases() {
          const response = await fetch(CASES_DATA_URL);
          if (!response.ok) {
            throw new Error(`No se pudo cargar el archivo de registros (${response.status}).`);
          }
          const records = await response.json();
          if (!Array.isArray(records)) {
            throw new TypeError("El archivo de registros debe contener una lista JSON.");
          }
          return records;
        },

        buildDescription(record) {
          const ocupacion = String(record.ocupacion || "").trim() || (currentLang === "en" ? "Citizen" : "Ciudadano");
          const causa = String(record.causaMuerte || "").trim() || (currentLang === "en" ? "died under investigation" : "falleció en circunstancias bajo investigación");
          const lugar = String(record.lugar || record.estado || "").trim() || "Venezuela";
          const evento = String(record.evento || "").trim() || (currentLang === "en" ? "the recorded events" : "los hechos registrados");
          const edad = DateUtils.ageAtDeath(record.nacimiento, record.fallecimiento);
          if (currentLang === "en") {
            const cierreEdad = edad ? `died at age ${edad}` : "died on the recorded date";
            return `${ocupacion}, ${causa} in ${lugar} during ${evento}, ${cierreEdad}.`;
          }
          const cierreEdad = edad ? `murió a la edad de ${edad}` : "murió en la fecha registrada";
          return `${ocupacion}, ${causa} en ${lugar} durante ${evento}, ${cierreEdad}.`;
        },

        validateAndSanitize(rawCases) {
          validationWarnings = 0;
          this.invalidateCaches();
          const seenIds = new Set();
          const sanitized = [];
          const sourceList = Array.isArray(rawCases) ? rawCases : [];

          const lookupMap = new Map();
          for (const s of VENEZUELA_STATES) {
            lookupMap.set(TextUtils.normalize(s), s);
          }
          for (const raw of sourceList) {
            if (raw && typeof raw === "object" && typeof raw.estado === "string") {
              const trimmed = raw.estado.trim();
              const norm = TextUtils.normalize(trimmed);
              if (norm && !lookupMap.has(norm)) {
                lookupMap.set(norm, trimmed);
              }
            }
          }
          this.stateLookupCache = lookupMap;

          for (const raw of sourceList) {
            if (!raw || typeof raw !== "object") {
              this.recordWarning("[MemorialApp] Registro omitido: no es un objeto válido.");
              continue;
            }

            const id = String(raw.id || "").trim();
            if (!id) {
              this.recordWarning("[MemorialApp] Registro omitido: falta id.");
              continue;
            }
            if (seenIds.has(id)) {
              this.recordWarning(`[MemorialApp] ID duplicado omitido: ${id}`);
              continue;
            }

            const apellidos = String(raw.apellidos || "").trim();
            const nombres = String(raw.nombres || "").trim();
            const nombre = String(raw.nombre || (apellidos && nombres ? `${nombres} ${apellidos}` : apellidos || nombres)).trim();
            if (!nombre) {
              this.recordWarning(`[MemorialApp] Registro ${id} omitido: falta nombre.`);
              continue;
            }

            const rawBirth = String(raw.nacimiento || "").trim();
            const rawDeath = String(raw.fallecimiento || "").trim();
            const nacimiento = DateUtils.isValidIsoDate(rawBirth) ? rawBirth : "";
            const fallecimiento = DateUtils.isValidIsoDate(rawDeath) ? rawDeath : "";
            if (rawBirth && !nacimiento) this.recordWarning(`[MemorialApp] Fecha de nacimiento inválida en ${id}: ${rawBirth}`);
            if (rawDeath && !fallecimiento) this.recordWarning(`[MemorialApp] Fecha de fallecimiento inválida en ${id}: ${rawDeath}`);

            const rawEstado = String(raw.estado || "").trim();
            const matchedEstado = rawEstado ? this.resolveStateName(rawEstado) : "";
            const isKnownEstado = VENEZUELA_STATES.includes(matchedEstado);
            if (rawEstado && !isKnownEstado) {
              this.recordWarning(`[MemorialApp] Estado no reconocido en ${id}: ${rawEstado}`);
            }

            const rawFoto = String(raw.foto || "").trim();
            const foto = this.isSafePhotoUrl(rawFoto) ? rawFoto : "";
            if (rawFoto && !foto) {
              this.recordWarning(`[MemorialApp] URL de foto rechazada en ${id}.`);
            }

            const ocupacion = String(raw.ocupacion || "").trim();
            const causaMuerte = String(raw.causaMuerte || "").trim();
            const lugar = String(raw.lugar || "").trim();
            const evento = String(raw.evento || "").trim();
            const verificacion = String(raw.verificacion || "").trim();
            const resumen = String(raw.resumen || "").trim() || this.buildDescription({
              ocupacion,
              causaMuerte,
              lugar,
              evento,
              estado: matchedEstado || rawEstado,
              nacimiento,
              fallecimiento
            });

            seenIds.add(id);
            sanitized.push({
              id,
              apellidos,
              nombres,
              nombre,
              nacimiento,
              fallecimiento,
              estado: matchedEstado || rawEstado,
              lugar,
              ocupacion,
              causaMuerte,
              evento,
              verificacion,
              resumen,
              fuente: String(raw.fuente || "").trim(),
              foto
            });
          }

          return sanitized;
        },

        formatName(c) {
          return c.apellidos && c.nombres ? `${c.apellidos}, ${c.nombres}` : c.nombre;
        },

        isValidBase64Payload(payload) {
          if (!payload || payload.length % 4 !== 0) return false;
          return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(payload);
        },

        isSafePhotoUrl(url) {
          const raw = (url || "").trim();
          if (!raw) return false;

          const dataMatch = /^data:image\/(png|jpe?g|webp|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(raw);
          if (dataMatch) return this.isValidBase64Payload(dataMatch[2]);

          if (/^https:\/\//i.test(raw)) {
            try {
              const parsed = new URL(raw);
              if (parsed.protocol !== "https:") return false;
              if (parsed.username || parsed.password) return false;
              return ALLOWED_PHOTO_HOSTS.has(parsed.hostname.toLowerCase());
            } catch {
              return false;
            }
          }

          if (/^http:\/\//i.test(raw)) return false;

          if (/^(?:\.\/|\.\.\/|\/)?(?!\/)[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp|gif|svg)(?:[?#].*)?$/i.test(raw)) {
            return true;
          }

          return false;
        },

        yearSpan(c) {
          return `(${DateUtils.yearOf(c.nacimiento)}\u2014${DateUtils.yearOf(c.fallecimiento)})`;
        },

        searchIndex(c) {
          const cached = this.indexCache.get(c);
          if (cached) return cached;

          const nameRaw = `${this.formatName(c)} ${c.nombre}`;
          const name = TextUtils.normalize(nameRaw);
          const state = TextUtils.normalize(c.estado);
          const source = TextUtils.normalize(c.fuente);
          const summary = TextUtils.normalize(c.resumen);
          const full = TextUtils.normalize([
            this.formatName(c),
            c.nombre,
            c.estado,
            c.lugar,
            c.ocupacion,
            c.causaMuerte,
            c.evento,
            c.verificacion,
            c.nacimiento,
            c.fallecimiento,
            DateUtils.formatFull(c.nacimiento, "es"),
            DateUtils.formatFull(c.fallecimiento, "es"),
            c.resumen,
            c.fuente
          ].join(" "));

          const index = {
            name,
            nameWords: name.split(/[^a-z0-9]+/).filter(Boolean),
            state,
            stateWords: state.split(/[^a-z0-9]+/).filter(Boolean),
            source,
            sourceWords: source.split(/[^a-z0-9]+/).filter(Boolean),
            summary,
            full,
            fullWords: full.split(/[^a-z0-9]+/).filter(Boolean),
            birthStartKey: DateUtils.toNumericKey(c.nacimiento, "start"),
            birthEndKey: DateUtils.toNumericKey(c.nacimiento, "end"),
            deathStartKey: DateUtils.toNumericKey(c.fallecimiento, "start"),
            deathEndKey: DateUtils.toNumericKey(c.fallecimiento, "end")
          };
          this.indexCache.set(c, index);
          return index;
        },

        findById(id) {
          return CASES.find((item) => item.id === id) || null;
        },

        states() {
          if (this.statesCache) return this.statesCache;
          const values = new Set(VENEZUELA_STATES);
          for (const c of CASES) {
            if (c.estado) values.add(c.estado);
          }
          this.statesCache = [...values].sort((a, b) => a.localeCompare(b, "es"));
          return this.statesCache;
        },

        stateCounts() {
          if (this.stateCountsCache) return this.stateCountsCache;
          const map = new Map();
          for (const c of CASES) {
            if (!c.estado) continue;
            map.set(c.estado, (map.get(c.estado) || 0) + 1);
          }
          this.stateCountsCache = map;
          return map;
        },

        resolveStateName(raw) {
          const norm = TextUtils.normalize(raw);
          if (!norm) return raw;
          if (!this.stateLookupCache) {
            const map = new Map();
            for (const s of this.states()) {
              map.set(TextUtils.normalize(s), s);
            }
            this.stateLookupCache = map;
          }
          return this.stateLookupCache.get(norm) || raw;
        },

        matchesQuery(c, parsed) {
          const idx = this.searchIndex(c);

          for (const phrase of parsed.phrases) {
            if (!idx.full.includes(phrase)) return false;
          }

          for (const token of parsed.tokens) {
            const fullHit = TextUtils.fuzzyTokenMatch(token, idx.fullWords);
            if (!idx.full.includes(token) && !fullHit.matched) return false;
          }

          const birthY = DateUtils.parseIsoParts(c.nacimiento)?.year;
          const deathY = DateUtils.parseIsoParts(c.fallecimiento)?.year;

          for (const yr of parsed.years) {
            if (deathY !== yr) return false;
          }

          for (const range of parsed.yearRanges) {
            const birthIn =
              (birthY !== null && birthY >= range.start && birthY <= range.end) ||
              (idx.birthStartKey !== null && idx.birthEndKey !== null &&
                idx.birthStartKey <= range.endKey && idx.birthEndKey >= range.startKey);
            const deathIn =
              (deathY !== null && deathY >= range.start && deathY <= range.end) ||
              (idx.deathStartKey !== null && idx.deathEndKey !== null &&
                idx.deathStartKey <= range.endKey && idx.deathEndKey >= range.startKey);
            if (!birthIn && !deathIn) return false;
          }

          for (const src of parsed.sources) {
            if (!idx.source.includes(src)) return false;
          }

          for (const st of parsed.states) {
            const normSt = TextUtils.normalize(this.resolveStateName(st));
            if (!idx.state || idx.state !== normSt) return false;
          }

          if (parsed.fromKey !== null && (idx.deathStartKey === null || idx.deathStartKey < parsed.fromKey)) return false;
          if (parsed.toKey !== null && (idx.deathEndKey === null || idx.deathEndKey > parsed.toKey)) return false;

          return true;
        },

        computeRelevance(c, parsed) {
          const idx = this.searchIndex(c);
          let score = 0;
          let usedFuzzy = false;

          for (const phrase of parsed.phrases) {
            score += idx.name.includes(phrase) ? 24 : 12;
          }

          for (const token of parsed.tokens) {
            const nameHit = TextUtils.fuzzyTokenMatch(token, idx.nameWords);
            const stateHit = TextUtils.fuzzyTokenMatch(token, idx.stateWords);
            const sourceHit = TextUtils.fuzzyTokenMatch(token, idx.sourceWords);

            if (idx.name.includes(token) || nameHit.matched) {
              score += nameHit.score || 12;
              if (nameHit.fuzzy) usedFuzzy = true;
            } else if (idx.state.includes(token) || stateHit.matched) {
              score += stateHit.score || 8;
              if (stateHit.fuzzy) usedFuzzy = true;
            } else if (idx.source.includes(token) || sourceHit.matched) {
              score += sourceHit.score || 6;
              if (sourceHit.fuzzy) usedFuzzy = true;
            } else {
              const fullHit = TextUtils.fuzzyTokenMatch(token, idx.fullWords);
              score += fullHit.score || 3;
              if (fullHit.fuzzy) usedFuzzy = true;
            }
          }

          const birthY = DateUtils.parseIsoParts(c.nacimiento)?.year;
          const deathY = DateUtils.parseIsoParts(c.fallecimiento)?.year;

          score += parsed.years.length * 10;

          for (const range of parsed.yearRanges) {
            const deathIn =
              (deathY !== null && deathY >= range.start && deathY <= range.end) ||
              (idx.deathStartKey !== null && idx.deathEndKey !== null &&
                idx.deathStartKey <= range.endKey && idx.deathEndKey >= range.startKey);
            score += deathIn ? 10 : 6;
          }

          score += parsed.sources.length * 8;
          score += parsed.states.length * 8;

          return { score, usedFuzzy };
        },

        scoreCase(c, parsed) {
          if (!this.matchesQuery(c, parsed)) return null;
          return this.computeRelevance(c, parsed);
        },

        filterAndSort({ q, estado, orden }) {
          const parsed = QueryParser.parse(q);
          const hasQuery = Boolean((q || "").trim());
          const normEstado = TextUtils.normalize(this.resolveStateName(estado));
          const scored = [];
          let anyFuzzy = false;

          for (const c of CASES) {
            if (normEstado && TextUtils.normalize(c.estado) !== normEstado) continue;
            const result = this.scoreCase(c, parsed);
            if (result === null) continue;
            if (result.usedFuzzy) anyFuzzy = true;
            scored.push({ item: c, score: result.score });
          }

          scored.sort((a, b) => {
            if (hasQuery && orden === "relevancia" && b.score !== a.score) {
              return b.score - a.score;
            }
            if (orden === "fecha-asc") {
              return DateUtils.compareChrono(a.item.fallecimiento, b.item.fallecimiento);
            }
            if (orden === "fecha-desc") {
              return DateUtils.compareChrono(b.item.fallecimiento, a.item.fallecimiento);
            }
            return this.formatName(a.item).localeCompare(this.formatName(b.item), "es", { sensitivity: "base" });
          });

          return {
            items: scored.map((s) => s.item),
            parsed,
            hasQuery,
            anyFuzzy
          };
        }
      };

      const FilterStorage = {
        read() {
          try {
            const raw = window.localStorage.getItem(FILTER_STORAGE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== "object") return null;
            const orden = (currentLang === "en" ? ORDER_OPTIONS_EN : ORDER_OPTIONS_ES).some((o) => o.value === parsed.orden)
              ? parsed.orden
              : DEFAULT_STATE.orden;
            const rawEstado = typeof parsed.estado === "string" ? parsed.estado.trim() : "";
            const estado = rawEstado ? Catalog.resolveStateName(rawEstado) : "";
            const q = typeof parsed.q === "string" ? parsed.q.slice(0, 200) : "";
            return { q, estado, orden };
          } catch {
            return null;
          }
        },

        write(stateObj) {
          try {
            const payload = {
              q: stateObj.q || "",
              estado: stateObj.estado || "",
              orden: ORDER_OPTIONS_ES.some((o) => o.value === stateObj.orden)
                ? stateObj.orden
                : DEFAULT_STATE.orden
            };
            if (!payload.q && !payload.estado && payload.orden === DEFAULT_STATE.orden) {
              window.localStorage.removeItem(FILTER_STORAGE_KEY);
            } else {
              window.localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(payload));
            }
          } catch {
            // Ignorar si localStorage no está disponible.
          }
        }
      };

      const A11yStorage = {
        read() {
          try {
            const raw = window.localStorage.getItem(A11Y_STORAGE_KEY);
            if (!raw) return { ...DEFAULT_A11Y };
            const parsed = JSON.parse(raw);
            if (!parsed || typeof parsed !== "object") return { ...DEFAULT_A11Y };
            return {
              largeText: Boolean(parsed.largeText),
              highContrast: Boolean(parsed.highContrast),
              underlineLinks: Boolean(parsed.underlineLinks),
              reducedMotion: Boolean(parsed.reducedMotion)
            };
          } catch {
            return { ...DEFAULT_A11Y };
          }
        },

        write(settings) {
          try {
            window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(settings));
          } catch {
            // Ignorar si localStorage no está disponible.
          }
        }
      };

      const LangStorage = {
        detectByLocation() {
          try {
            const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
            if (saved === "es" || saved === "en") return saved;
          } catch {
            // Ignorar si localStorage no está disponible.
          }
          try {
            const params = new URLSearchParams(window.location.search);
            const langParam = (params.get("lang") || "").toLowerCase();
            if (langParam === "es" || langParam === "en") return langParam;
          } catch {
            // Ignorar.
          }
          try {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
            if (tz === "America/Caracas") return "es";
            const locales = Array.isArray(navigator.languages) && navigator.languages.length
              ? navigator.languages
              : [navigator.language || ""];
            const isSpanishLocale = locales.some((loc) => String(loc || "").toLowerCase().startsWith("es"));
            return isSpanishLocale ? "es" : "en";
          } catch {
            return "es";
          }
        },

        write(lang) {
          try {
            window.localStorage.setItem(LANG_STORAGE_KEY, lang);
          } catch {
            // Ignorar.
          }
        }
      };

      const UrlState = {
        readRoute() {
          const params = new URLSearchParams(window.location.search);
          const pageParam = (params.get("pagina") || "").toLowerCase();
          const hash = (window.location.hash || "").toLowerCase();
          if (pageParam === "acerca-del-sitio" || hash === "#acerca-del-sitio") {
            return "acerca";
          }
          return "inicio";
        },

        read() {
          const params = new URLSearchParams(window.location.search);
          const hashMatch = /^#ficha-([A-Za-z0-9_-]+)$/.exec(window.location.hash || "");
          const saved = FilterStorage.read();

          const hasQParam = params.has("q");
          const hasEstadoParam = params.has("estado");
          const hasOrdenParam = params.has("orden");

          const q = hasQParam ? (params.get("q") || "") : (saved ? saved.q : DEFAULT_STATE.q);
          const rawEstado = hasEstadoParam ? (params.get("estado") || "") : (saved ? saved.estado : DEFAULT_STATE.estado);
          const estado = rawEstado ? Catalog.resolveStateName(rawEstado) : "";

          const ordenParam = hasOrdenParam ? params.get("orden") : (saved ? saved.orden : DEFAULT_STATE.orden);
          const orden = ORDER_OPTIONS_ES.some((o) => o.value === ordenParam)
            ? ordenParam
            : DEFAULT_STATE.orden;

          const casoParam = params.get("caso") || (hashMatch ? hashMatch[1] : null);
          const casoValido = casoParam && Catalog.findById(casoParam) ? casoParam : null;

          return { q, estado, orden, caso: casoValido };
        },

        write(state, { mode = "replace", route = "inicio" } = {}) {
          const url = new URL(window.location.href);
          const params = url.searchParams;

          if (route === "acerca") {
            params.set("pagina", "acerca-del-sitio");
          } else {
            params.delete("pagina");
            if (state.q) params.set("q", state.q);
            else params.delete("q");

            if (state.estado) params.set("estado", state.estado);
            else params.delete("estado");

            if (state.orden && state.orden !== DEFAULT_STATE.orden) params.set("orden", state.orden);
            else params.delete("orden");

            if (state.caso) params.set("caso", state.caso);
            else params.delete("caso");
          }
          url.hash = "";

          const queryStr = params.toString();
          const nextUrl = queryStr ? `${url.pathname}?${queryStr}` : url.pathname;
          const currentUrl = `${window.location.pathname}${window.location.search}`;
          if (nextUrl === currentUrl && !window.location.hash) return;

          if (mode === "push") {
            window.history.pushState({ ...state, route }, "", nextUrl);
          } else {
            window.history.replaceState({ ...state, route }, "", nextUrl);
          }
        }
      };

      let state = { ...DEFAULT_STATE };
      let a11ySettings = { ...DEFAULT_A11Y };
      let currentLang = "es";
      let currentRoute = "inicio";
      let routeTransitionTimer = null;
      let routeTransitionToken = 0;
      let cardCloseTimer = null;
      let activeCardMediaLoader = null;
      let searchDebounceTimer = null;
      let lastRenderedShaftSignature = "";
      let bannerAttempt = 0;
      let heroLoader = null;
      let shaftResizeObserver = null;
      const prefersReducedMotion = () =>
        a11ySettings.reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const t = () => I18N[currentLang] || I18N.es;

      function applyLanguageUI() {
        const dict = t();
        document.documentElement.lang = dict.htmlLang;
        dom.langCurrentIso.textContent = currentLang.toUpperCase();
        dom.langToggle.setAttribute("aria-label", dict.langAria);
        dom.skipLink.textContent = dict.skipLink;
        dom.brandHomeLink.title = dict.brandTitle;
        dom.brandTitleText.textContent = dict.brandText;
        dom.a11yToggle.setAttribute("aria-label", dict.a11yAria);
        dom.a11yToggle.title = dict.a11yAria;
        dom.a11yTitle.textContent = dict.a11yTitle;
        dom.a11yLargeText.querySelector("[data-a11y-label]").textContent = dict.a11yLargeText;
        dom.a11yHighContrast.querySelector("[data-a11y-label]").textContent = dict.a11yHighContrast;
        dom.a11yUnderlineLinks.querySelector("[data-a11y-label]").textContent = dict.a11yUnderlineLinks;
        dom.a11yReducedMotion.querySelector("[data-a11y-label]").textContent = dict.a11yReducedMotion;
        dom.a11yReset.textContent = dict.a11yReset;
        dom.globalMenuToggle.setAttribute("aria-label", dict.menuAria);
        dom.globalMenuToggle.title = dict.menuAria;
        dom.menuHomeLabel.textContent = dict.menuHome;
        dom.menuAboutLabel.textContent = dict.menuAbout;
        dom.heroBannerStatusText.textContent = dict.bannerLoading;
        dom.heroBannerRetry.textContent = dict.bannerRetry;
        dom.searchToggle.setAttribute("aria-label", dict.searchAria);
        dom.searchToggle.title = dict.searchAria;
        dom.searchQLab.textContent = dict.searchLabel;
        dom.q.placeholder = dict.searchPlaceholder;
        dom.btnClearQ.setAttribute("aria-label", dict.clearSearchAria);
        dom.btnSearchInfo.setAttribute("aria-label", dict.searchInfoAria);
        dom.btnSearchInfo.title = dict.searchInfoAria;
        dom.searchInfoCopy.innerHTML = dict.searchInfoHtml;
        dom.estadoLabel.textContent = dict.stateLabel;
        dom.stateMenuFilter.placeholder = dict.stateFilterPlaceholder;
        dom.ordenLabel.textContent = dict.orderLabel;
        dom.btnClear.textContent = dict.clearBtn;
        dom.btnApply.textContent = dict.applyBtn;
        dom.pedestalText.textContent = dict.pedestal;
        dom.acercaTitle.textContent = dict.aboutTitle;
        dom.aboutBackLabel.textContent = dict.aboutBack;
        dom.aboutBody.innerHTML = `<p>${dict.aboutP1}</p><p>${dict.aboutP2}</p><p class="subpage-privacy">${dict.aboutPrivacyHtml}</p>`;
        dom.aboutReqTitle.textContent = dict.aboutReqTitle;
        dom.aboutReqIntro.textContent = dict.aboutReqIntro;
        dom.aboutReqList.innerHTML = dict.reqItems.map((txt, idx) =>
          `<li class="requirements-item"><span class="requirements-num">0${idx + 1}</span><span class="requirements-text"><strong>${txt}</strong></span></li>`
        ).join("");
        dom.aboutSendCopy.innerHTML = dict.aboutSendHtml;
        dom.aboutSafetyCopy.textContent = dict.aboutSafety;
        dom.siteFooter.textContent = dict.footer;

        document.title = currentRoute === "acerca" ? dict.titleAbout : dict.titleMain;
        applyA11ySettings();
      }

      function clearCardMediaLoader() {
        if (activeCardMediaLoader) {
          activeCardMediaLoader.cancel();
          activeCardMediaLoader = null;
        }
      }

      function trapPopoverFocus(event, popoverEl) {
        if (event.key !== "Tab" || !popoverEl || !popoverEl.classList.contains("open")) return false;
        const focusables = DomUtils.getFocusableElements(popoverEl);
        if (!focusables.length) return false;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey) {
          if (document.activeElement === first || !popoverEl.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
            return true;
          }
        } else if (document.activeElement === last || !popoverEl.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
          return true;
        }
        return false;
      }

      function applyA11ySettings() {
        const dict = t();
        document.body.classList.toggle("a11y-large-text", a11ySettings.largeText);
        document.body.classList.toggle("a11y-high-contrast", a11ySettings.highContrast);
        document.body.classList.toggle("a11y-underline-links", a11ySettings.underlineLinks);
        document.body.classList.toggle("a11y-reduced-motion", a11ySettings.reducedMotion);

        const buttons = [
          [dom.a11yLargeText, a11ySettings.largeText],
          [dom.a11yHighContrast, a11ySettings.highContrast],
          [dom.a11yUnderlineLinks, a11ySettings.underlineLinks],
          [dom.a11yReducedMotion, a11ySettings.reducedMotion]
        ];
        for (const [btn, active] of buttons) {
          btn.setAttribute("aria-pressed", String(active));
          const labelEl = btn.querySelector("[data-state-label]");
          if (labelEl) labelEl.textContent = active ? dict.yes : dict.no;
        }

        const anyActive = Object.values(a11ySettings).some(Boolean);
        dom.a11yToggle.classList.toggle("has-filters", anyActive);
        requestAnimationFrame(syncShaftOutline);
      }

      function setLangOpen(open, { returnFocus = false } = {}) {
        dom.langPopover.classList.toggle("open", open);
        dom.langToggle.setAttribute("aria-expanded", String(open));
        if (open) {
          setA11yOpen(false);
          setGlobalMenuOpen(false);
          setSearchOpen(false);
        } else if (returnFocus) {
          dom.langToggle.focus();
        }
      }

      function setA11yOpen(open, { returnFocus = false } = {}) {
        dom.a11yPopover.classList.toggle("open", open);
        dom.a11yToggle.setAttribute("aria-expanded", String(open));
        if (open) {
          setLangOpen(false);
          setSearchOpen(false);
          setGlobalMenuOpen(false);
          const focusables = DomUtils.getFocusableElements(dom.a11yPopover);
          if (focusables.length) requestAnimationFrame(() => focusables[0].focus());
        } else if (returnFocus) {
          dom.a11yToggle.focus();
        }
      }

      function syncShaftOutline() {
        if (!dom.shaft || !dom.shaftOutline || !dom.shaftOutlinePath) return;
        const width = Math.max(1, Math.round(dom.shaft.clientWidth));
        const height = Math.max(1, Math.round(dom.shaft.clientHeight));
        const chamfer = 26;
        const half = 0.5;
        const d = [
          `M ${half} ${height}`,
          `L ${half} ${chamfer}`,
          `L ${chamfer} ${half}`,
          `L ${width - chamfer} ${half}`,
          `L ${width - half} ${chamfer}`,
          `L ${width - half} ${height}`
        ].join(" ");
        dom.shaftOutline.setAttribute("viewBox", `0 0 ${width} ${height}`);
        dom.shaftOutlinePath.setAttribute("d", d);
      }

      function initShaftResizeObserver() {
        if (!dom.shaft || typeof ResizeObserver === "undefined") return;
        if (shaftResizeObserver) shaftResizeObserver.disconnect();
        shaftResizeObserver = new ResizeObserver(() => {
          syncShaftOutline();
        });
        shaftResizeObserver.observe(dom.shaft);
      }

      function loadHeroBanner(isRetry = false) {
        const dict = t();
        if (isRetry && heroLoader) {
          heroLoader.retry();
          return;
        }
        if (heroLoader) heroLoader.cancel();
        heroLoader = MediaLoader.load({
          container: dom.heroBanner,
          img: dom.heroBannerImg,
          statusEl: dom.heroBannerStatus,
          statusTextEl: dom.heroBannerStatusText,
          retryBtn: dom.heroBannerRetry,
          src: HERO_BANNER_SRC,
          alt: "",
          loadedClass: "is-loaded",
          loadingClass: "is-loading",
          loadingText: dict.bannerLoading,
          retryText: dict.bannerLoading,
          errorText: dict.bannerError,
          attempt: bannerAttempt,
          onAttemptChange: (next) => {
            bannerAttempt = next;
          }
        });
      }

      function focusRouteHeading(route, explicitTarget = null) {
        if (explicitTarget && typeof explicitTarget.focus === "function") {
          requestAnimationFrame(() => explicitTarget.focus());
          return;
        }
        requestAnimationFrame(() => {
          if (route === "acerca") {
            dom.acercaTitle.focus({ preventScroll: true });
          } else {
            dom.main.focus({ preventScroll: true });
          }
        });
      }

      function applyRouteVisibility(route, { animateEnter = false } = {}) {
        const dict = t();
        const isAbout = route === "acerca";
        const incomingView = isAbout ? dom.acercaView : dom.memorialView;
        const outgoingView = isAbout ? dom.memorialView : dom.acercaView;

        outgoingView.classList.remove("route-entering", "route-exiting");
        outgoingView.hidden = true;
        outgoingView.inert = true;

        incomingView.hidden = false;
        incomingView.inert = false;
        incomingView.classList.remove("route-entering", "route-exiting");
        if (animateEnter && !prefersReducedMotion()) {
          void incomingView.offsetWidth;
          incomingView.classList.add("route-entering");
        }

        dom.searchTriggerWrap.hidden = isAbout;
        dom.menuHomeLink.setAttribute("aria-current", isAbout ? "false" : "page");
        dom.menuAboutLink.setAttribute("aria-current", isAbout ? "page" : "false");

        document.title = isAbout ? dict.titleAbout : dict.titleMain;
      }

      function navigateToRoute(route, { historyMode = "push", focusTarget = null, animate = true } = {}) {
        const targetRoute = route === "acerca" ? "acerca" : "inicio";
        const sameRoute = targetRoute === currentRoute;

        setLangOpen(false);
        setA11yOpen(false);
        setGlobalMenuOpen(false);
        setSearchOpen(false);
        closeAllSiteMenus();

        if (routeTransitionTimer) {
          clearTimeout(routeTransitionTimer);
          routeTransitionTimer = null;
        }
        routeTransitionToken += 1;
        const token = routeTransitionToken;

        if (sameRoute) {
          applyRouteVisibility(currentRoute, { animateEnter: false });
          UrlState.write(state, { mode: historyMode, route: currentRoute });
          window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
          focusRouteHeading(currentRoute, focusTarget);
          return;
        }

        const currentView = currentRoute === "acerca" ? dom.acercaView : dom.memorialView;
        currentRoute = targetRoute;
        UrlState.write(state, { mode: historyMode, route: currentRoute });

        const finishSwitch = () => {
          if (token !== routeTransitionToken) return;
          applyRouteVisibility(currentRoute, { animateEnter: animate });
          window.scrollTo({ top: 0, behavior: "auto" });
          focusRouteHeading(currentRoute, focusTarget);
        };

        if (animate && !prefersReducedMotion() && !currentView.hidden) {
          currentView.inert = true;
          currentView.classList.remove("route-entering");
          currentView.classList.add("route-exiting");
          routeTransitionTimer = setTimeout(() => {
            routeTransitionTimer = null;
            finishSwitch();
          }, 180);
        } else {
          finishSwitch();
        }
      }

      function createSiteMenuController({ container, toggle, valueEl, panel, list, filterInput = null, getSelectedValue = () => "" }) {
        let allOptions = [];
        let visibleOptions = [];
        let activeIndex = -1;
        let onSelectCallback = null;

        function clearVisualFocus() {
          activeIndex = -1;
          list.querySelectorAll(".site-menu-option.is-focused").forEach((btn) => {
            btn.classList.remove("is-focused");
          });
          list.removeAttribute("aria-activedescendant");
        }

        function syncSelection(currentValue, fallbackLabel) {
          const normCurrent = TextUtils.normalize(currentValue);
          let matchedLabel = fallbackLabel;
          const buttons = list.querySelectorAll(".site-menu-option");
          for (const btn of buttons) {
            const isMatch = TextUtils.normalize(btn.dataset.value) === normCurrent;
            btn.setAttribute("aria-selected", String(isMatch));
            if (isMatch) matchedLabel = btn.dataset.label || btn.textContent;
          }
          valueEl.textContent = matchedLabel;
        }

        function setFocusedIndex(index) {
          const buttons = [...list.querySelectorAll(".site-menu-option")];
          activeIndex = buttons.length ? Math.max(0, Math.min(index, buttons.length - 1)) : -1;
          buttons.forEach((btn, i) => {
            const isFocused = i === activeIndex;
            btn.classList.toggle("is-focused", isFocused);
            if (isFocused) {
              list.setAttribute("aria-activedescendant", btn.id);
              btn.scrollIntoView({ block: "nearest" });
            }
          });
          if (activeIndex < 0) list.removeAttribute("aria-activedescendant");
        }

        function renderFilteredList(currentValue) {
          const query = filterInput ? TextUtils.normalize(filterInput.value) : "";
          visibleOptions = query
            ? allOptions.filter((opt) => TextUtils.normalize(opt.label).includes(query))
            : allOptions.slice();

          list.innerHTML = "";
          activeIndex = -1;

          if (!visibleOptions.length) {
            const li = document.createElement("li");
            li.className = "site-menu-empty";
            li.textContent = currentLang === "en" ? "No matches." : "Sin coincidencias.";
            list.appendChild(li);
            list.removeAttribute("aria-activedescendant");
            return;
          }

          const normCurrent = TextUtils.normalize(currentValue);
          const listPrefix = list.id || "menu-opt";
          visibleOptions.forEach((opt, idx) => {
            const li = document.createElement("li");

            const btn = document.createElement("button");
            btn.type = "button";
            btn.id = `${listPrefix}-opt-${idx}`;
            btn.className = "site-menu-option";
            btn.setAttribute("role", "option");
            btn.dataset.value = opt.value;
            btn.dataset.label = opt.label;
            const isSelected = TextUtils.normalize(opt.value) === normCurrent;
            btn.setAttribute("aria-selected", String(isSelected));
            if (isSelected) activeIndex = idx;

            const label = document.createElement("span");
            label.textContent = opt.label;
            btn.appendChild(label);

            if (typeof opt.count === "number") {
              const count = document.createElement("span");
              count.className = "site-menu-count";
              count.textContent = String(opt.count);
              btn.appendChild(count);
            }

            btn.addEventListener("click", () => {
              if (onSelectCallback) onSelectCallback(opt.value);
              setOpen(false);
              toggle.focus();
            });

            li.appendChild(btn);
            list.appendChild(li);
          });

          if (activeIndex >= 0) setFocusedIndex(activeIndex);
        }

        function setOpen(open) {
          panel.classList.toggle("open", open);
          toggle.setAttribute("aria-expanded", String(open));
          if (open) {
            if (filterInput) {
              filterInput.value = "";
              renderFilteredList(getSelectedValue());
              requestAnimationFrame(() => filterInput.focus());
            } else {
              renderFilteredList(getSelectedValue());
            }
          } else {
            clearVisualFocus();
          }
        }

        function isOpen() {
          return panel.classList.contains("open");
        }

        function renderOptions(options, currentValue, onSelect) {
          allOptions = options;
          onSelectCallback = onSelect;
          renderFilteredList(currentValue);
        }

        toggle.addEventListener("click", (e) => {
          e.stopPropagation();
          const next = !isOpen();
          closeAllSiteMenus(panel);
          setOpen(next);
        });

        toggle.addEventListener("keydown", (e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            if (!isOpen()) {
              closeAllSiteMenus(panel);
              setOpen(true);
            } else {
              setFocusedIndex(activeIndex + 1);
            }
          }
        });

        if (filterInput) {
          filterInput.addEventListener("input", () => {
            renderFilteredList(getSelectedValue());
          });
          filterInput.addEventListener("keydown", (e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setFocusedIndex(activeIndex + 1);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setFocusedIndex(activeIndex - 1);
            } else if (e.key === "Enter" && activeIndex >= 0 && visibleOptions[activeIndex]) {
              e.preventDefault();
              if (onSelectCallback) onSelectCallback(visibleOptions[activeIndex].value);
              setOpen(false);
              toggle.focus();
            } else if (e.key === "Escape") {
              e.stopPropagation();
              setOpen(false);
              toggle.focus();
            }
          });
        }

        list.addEventListener("keydown", (e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setFocusedIndex(activeIndex + 1);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setFocusedIndex(activeIndex - 1);
          } else if (e.key === "Enter" && activeIndex >= 0 && visibleOptions[activeIndex]) {
            e.preventDefault();
            if (onSelectCallback) onSelectCallback(visibleOptions[activeIndex].value);
            setOpen(false);
            toggle.focus();
          }
        });

        return { container, panel, syncSelection, setOpen, isOpen, renderOptions, renderFilteredList, clearVisualFocus };
      }

      const stateMenuCtrl = createSiteMenuController({
        container: dom.stateMenu,
        toggle: dom.stateMenuToggle,
        valueEl: dom.stateMenuValue,
        panel: dom.stateMenuPanel,
        list: dom.stateMenuList,
        filterInput: dom.stateMenuFilter,
        getSelectedValue: () => state.estado
      });

      const orderMenuCtrl = createSiteMenuController({
        container: dom.orderMenu,
        toggle: dom.orderMenuToggle,
        valueEl: dom.orderMenuValue,
        panel: dom.orderMenuPanel,
        list: dom.orderMenuList,
        getSelectedValue: () => state.orden
      });

      function closeAllSiteMenus(exceptPanel = null) {
        if (stateMenuCtrl.panel !== exceptPanel) stateMenuCtrl.setOpen(false);
        if (orderMenuCtrl.panel !== exceptPanel) orderMenuCtrl.setOpen(false);
      }

      function setSearchInfoOpen(open) {
        dom.searchInfoPopover.classList.toggle("open", open);
        dom.btnSearchInfo.setAttribute("aria-expanded", String(open));
      }

      function setGlobalMenuOpen(open, { returnFocus = false } = {}) {
        dom.globalMenuPopover.classList.toggle("open", open);
        dom.globalMenuToggle.setAttribute("aria-expanded", String(open));
        if (open) {
          setLangOpen(false);
          const focusables = DomUtils.getFocusableElements(dom.globalMenuPopover);
          if (focusables.length) requestAnimationFrame(() => focusables[0].focus());
        } else if (returnFocus) {
          dom.globalMenuToggle.focus();
        }
      }

      function syncControlsFromState() {
        const orderOpts = currentLang === "en" ? ORDER_OPTIONS_EN : ORDER_OPTIONS_ES;
        dom.q.value = state.q;
        dom.btnClearQ.classList.toggle("visible", Boolean(state.q.trim()));
        stateMenuCtrl.syncSelection(state.estado, t().allStates);
        stateMenuCtrl.renderFilteredList(state.estado);
        orderMenuCtrl.syncSelection(state.orden, orderOpts[1].label);
        orderMenuCtrl.renderFilteredList(state.orden);
      }

      function syncMenus() {
        const dict = t();
        const counts = Catalog.stateCounts();
        const orderOpts = currentLang === "en" ? ORDER_OPTIONS_EN : ORDER_OPTIONS_ES;
        const stateOptions = [
          { value: "", label: dict.allStates, count: CASES.length },
          ...Catalog.states().map((s) => ({ value: s, label: s, count: counts.get(s) || 0 }))
        ];

        stateMenuCtrl.renderOptions(stateOptions, state.estado, (value) => {
          state.estado = value;
          syncControlsFromState();
          renderAll({ animate: true, historyMode: "push" });
        });

        orderMenuCtrl.renderOptions(orderOpts, state.orden, (value) => {
          state.orden = value;
          syncControlsFromState();
          renderAll({ animate: true, historyMode: "push" });
        });
      }

      function renderMetrics(items) {
        const dict = t();
        if (!items.length) {
          dom.searchMetrics.textContent = validationWarnings
            ? `${dict.metricsPrefix}: — · ${dict.sourcesPrefix}: — · ${dict.warningsPrefix}: ${validationWarnings}`
            : `${dict.metricsPrefix}: — · ${dict.sourcesPrefix}: —`;
          return;
        }
        const decades = new Map();
        const sources = new Map();
        for (const c of items) {
          const y = DateUtils.parseIsoParts(c.fallecimiento)?.year;
          if (y !== null && y !== undefined) {
            const dec = `${Math.floor(y / 10) * 10}s`;
            decades.set(dec, (decades.get(dec) || 0) + 1);
          }
          const src = (c.fuente || dict.noSource).trim();
          sources.set(src, (sources.get(src) || 0) + 1);
        }
        const decText = [...decades.entries()]
          .sort((a, b) => a[0].localeCompare(b[0]))
          .map(([k, v]) => `${k} (${v})`)
          .join(", ") || "—";
        const srcText = [...sources.entries()]
          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es"))
          .slice(0, 2)
          .map(([k, v]) => `${k}: ${v}`)
          .join(" · ") || "—";
        const warnSuffix = validationWarnings ? ` · ${dict.warningsPrefix}: ${validationWarnings}` : "";
        dom.searchMetrics.textContent = `${dict.metricsPrefix}: ${decText} · ${dict.sourcesPrefix}: ${srcText}${warnSuffix}`;
      }

      function renderSearchMeta(items, parsed, anyFuzzy) {
        const filteredCount = items.length;
        const total = CASES.length;
        const hasFilters = Boolean(state.q.trim() || state.estado || state.orden !== DEFAULT_STATE.orden);
        dom.searchToggle.classList.toggle("has-filters", hasFilters);
        dom.popoverCount.textContent = currentLang === "en"
          ? `${filteredCount} of ${total} ${total === 1 ? "entry" : "entries"}`
          : `${filteredCount} de ${total} ${total === 1 ? "inscrito" : "inscritos"}`;
        renderMetrics(items);

        if (state.estado && parsed.states.length) {
          const sameState = parsed.states.some((s) => TextUtils.normalize(s) === TextUtils.normalize(state.estado));
          dom.searchStatus.textContent = sameState
            ? (currentLang === "en" ? "State filter combined with search" : "Filtro de estado combinado con búsqueda")
            : (currentLang === "en" ? "Note: both states apply (AND)" : "Nota: se aplican ambos estados (Y)");
        } else if (anyFuzzy && filteredCount > 0) {
          dom.searchStatus.textContent = currentLang === "en" ? "Includes approximate matches" : "Incluye coincidencias aproximadas";
        } else {
          dom.searchStatus.textContent = "";
        }

        dom.activeChips.innerHTML = "";
        const chips = [];

        if (state.estado) {
          chips.push({
            label: `${currentLang === "en" ? "State" : "Estado"}: ${state.estado}`,
            onRemove: () => {
              state.estado = "";
              syncControlsFromState();
              renderAll({ animate: true, historyMode: "push" });
            }
          });
        }
        for (const st of parsed.states) {
          const resolved = Catalog.resolveStateName(st);
          chips.push({
            label: `q ${currentLang === "en" ? "state" : "estado"}: ${resolved}`,
            onRemove: () => {
              state.q = QueryParser.removeFieldFromQuery(state.q, "estado", st);
              syncControlsFromState();
              renderAll({ animate: true, historyMode: "push" });
            }
          });
        }
        for (const ph of parsed.phrases) {
          chips.push({
            label: `${currentLang === "en" ? "Phrase" : "Frase"}: "${ph}"`,
            onRemove: () => {
              state.q = QueryParser.removePhraseOrRange(state.q, ph);
              syncControlsFromState();
              renderAll({ animate: true, historyMode: "push" });
            }
          });
        }
        for (const yr of parsed.years) {
          chips.push({
            label: `${currentLang === "en" ? "Death" : "Fallecimiento"}: ${yr}`,
            onRemove: () => {
              state.q = QueryParser.removeFieldFromQuery(state.q, "ano", String(yr));
              syncControlsFromState();
              renderAll({ animate: true, historyMode: "push" });
            }
          });
        }
        for (const rng of parsed.yearRanges) {
          chips.push({
            label: `${currentLang === "en" ? "Range" : "Rango"}: ${rng.label}`,
            onRemove: () => {
              state.q = QueryParser.removePhraseOrRange(state.q, rng.label);
              syncControlsFromState();
              renderAll({ animate: true, historyMode: "push" });
            }
          });
        }
        if (parsed.fromKey !== null) {
          chips.push({
            label: `${currentLang === "en" ? "From" : "Desde"}: ${parsed.fromRaw}`,
            onRemove: () => {
              state.q = QueryParser.removeFieldFromQuery(state.q, "desde");
              syncControlsFromState();
              renderAll({ animate: true, historyMode: "push" });
            }
          });
        }
        if (parsed.toKey !== null) {
          chips.push({
            label: `${currentLang === "en" ? "To" : "Hasta"}: ${parsed.toRaw}`,
            onRemove: () => {
              state.q = QueryParser.removeFieldFromQuery(state.q, "hasta");
              syncControlsFromState();
              renderAll({ animate: true, historyMode: "push" });
            }
          });
        }
        for (const src of parsed.sources) {
          chips.push({
            label: `${currentLang === "en" ? "Source" : "Fuente"}: ${src}`,
            onRemove: () => {
              state.q = QueryParser.removeFieldFromQuery(state.q, "fuente", src);
              syncControlsFromState();
              renderAll({ animate: true, historyMode: "push" });
            }
          });
        }

        for (const chip of chips) {
          const elChip = document.createElement("span");
          elChip.className = "filter-chip";
          const txt = document.createElement("span");
          txt.textContent = chip.label;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.textContent = "×";
          btn.setAttribute("aria-label", `Quitar ${chip.label}`);
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            chip.onRemove();
            if (dom.searchDrawer.classList.contains("open")) {
              dom.q.focus();
            }
          });
          elChip.append(txt, btn);
          dom.activeChips.appendChild(elChip);
        }

        dom.activeChipsWrap.classList.toggle("open", chips.length > 0);
      }

      function makeStrong(value) {
        const strong = document.createElement("strong");
        strong.textContent = String(value);
        return strong;
      }

      function updateCounter(filteredCount, visibleItems) {
        const total = CASES.length;
        const estadosInscritos = new Set(CASES.map((c) => c.estado).filter(Boolean)).size;
        const estadosFiltrados = new Set(visibleItems.map((c) => c.estado).filter(Boolean)).size;
        const isFiltered = filteredCount !== total || Boolean(state.q.trim() || state.estado);

        const frag = document.createDocumentFragment();
        if (currentLang === "en") {
          if (isFiltered) {
            frag.append(
              makeStrong(filteredCount),
              " of ",
              makeStrong(total),
              ` ${total === 1 ? "Registered name" : "Registered names"} · `,
              makeStrong(estadosFiltrados),
              " of ",
              makeStrong(estadosInscritos),
              ` ${estadosInscritos === 1 ? "State" : "States"}`
            );
          } else {
            frag.append(
              makeStrong(total),
              ` ${total === 1 ? "Registered name" : "Registered names"} · `,
              makeStrong(estadosInscritos),
              ` ${estadosInscritos === 1 ? "State" : "States"}`
            );
          }
        } else {
          if (isFiltered) {
            frag.append(
              makeStrong(filteredCount),
              " de ",
              makeStrong(total),
              ` ${total === 1 ? "Nombre inscrito" : "Nombres inscritos"} · `,
              makeStrong(estadosFiltrados),
              " de ",
              makeStrong(estadosInscritos),
              ` ${estadosInscritos === 1 ? "Estado" : "Estados"}`
            );
          } else {
            frag.append(
              makeStrong(total),
              ` ${total === 1 ? "Nombre inscrito" : "Nombres inscritos"} · `,
              makeStrong(estadosInscritos),
              ` ${estadosInscritos === 1 ? "Estado" : "Estados"}`
            );
          }
        }
        dom.counterText.replaceChildren(frag);
      }

      function syncSelectionState() {
        const buttons = dom.shaft.querySelectorAll(".slab-row[data-case-id]");
        for (const btn of buttons) {
          const isSelected = btn.dataset.caseId === state.caso;
          btn.setAttribute("aria-pressed", String(isSelected));
          if (isSelected) {
            btn.setAttribute("aria-controls", `ficha-${btn.dataset.caseId}`);
          } else {
            btn.removeAttribute("aria-controls");
          }
        }
      }

      function restoreSlabFocus(caseId) {
        if (!caseId) return;
        const target = dom.shaft.querySelector(`.slab-row[data-case-id="${CSS.escape(caseId)}"]`);
        if (target) target.focus();
      }

      function setOpenCase(caseId, { historyMode = "push", restoreFocus = false } = {}) {
        const previousId = state.caso;
        const nextId = state.caso === caseId ? null : caseId;
        state.caso = nextId;
        syncSelectionState();
        renderOpenCard();
        UrlState.write(state, { mode: historyMode, route: currentRoute });
        if (restoreFocus && !nextId && previousId) {
          restoreSlabFocus(previousId);
        }
      }

      function splitSources(rawSource) {
        const text = String(rawSource || "").trim();
        if (!text) return [t().noSource];
        return text
          .split(/\s*(?:\/|\||;|•|\n)\s*|\s+y\s+/i)
          .map((s) => s.trim())
          .filter(Boolean);
      }

      /* Elemento genérico interno: Tarjeta de Identificación */
      function buildWikiCard(c, highlightTerms) {
        clearCardMediaLoader();
        const dict = t();

        const card = document.createElement("article");
        card.className = "wiki-card marble-surface";
        card.id = `ficha-${c.id}`;
        card.setAttribute("aria-label", `Ficha de ${Catalog.formatName(c)}`);

        const btnClose = document.createElement("button");
        btnClose.type = "button";
        btnClose.className = "wiki-close-btn";
        btnClose.setAttribute("aria-label", dict.closeCardAria);
        btnClose.appendChild(DomUtils.buildCloseIcon());
        btnClose.addEventListener("click", (e) => {
          e.stopPropagation();
          setOpenCase(c.id, { historyMode: "push", restoreFocus: true });
        });

        const infobox = document.createElement("aside");
        infobox.className = "wiki-infobox";
        infobox.setAttribute("aria-label", `Marco fotográfico de ${Catalog.formatName(c)}`);

        const isPlaceholder = !c.foto;
        const frame = document.createElement("div");
        frame.className = isPlaceholder ? "wiki-photo-frame is-placeholder" : "wiki-photo-frame";

        const img = document.createElement("img");
        img.className = "global-media-img";

        const statusEl = document.createElement("div");
        statusEl.className = "global-media-status is-loading";
        statusEl.setAttribute("role", "status");
        statusEl.setAttribute("aria-live", "polite");

        const statusTextEl = document.createElement("span");
        statusTextEl.textContent = dict.bannerLoading;

        const retryBtn = document.createElement("button");
        retryBtn.type = "button";
        retryBtn.className = "global-media-retry";
        retryBtn.textContent = dict.bannerRetry;
        retryBtn.hidden = true;

        statusEl.append(statusTextEl, retryBtn);
        frame.append(img, statusEl);
        infobox.append(frame);

        activeCardMediaLoader = MediaLoader.load({
          container: frame,
          img,
          statusEl,
          statusTextEl,
          retryBtn,
          src: c.foto || PLACEHOLDER_PHOTO_SRC,
          alt: Catalog.formatName(c),
          loadedClass: "is-loaded",
          loadingClass: "is-loading",
          loadingText: dict.bannerLoading,
          retryText: dict.bannerLoading,
          errorText: dict.bannerError
        });

        const main = document.createElement("div");
        main.className = "wiki-main";

        const titleRow = document.createElement("div");
        titleRow.className = "wiki-title-row";

        const heading = document.createElement("h2");
        heading.className = "wiki-heading";
        heading.appendChild(TextUtils.buildHighlightFragment(Catalog.formatName(c), highlightTerms));
        titleRow.append(heading);

        const summary = document.createElement("p");
        summary.className = "wiki-summary";
        const descriptionText = (c.resumen || "").trim() || Catalog.buildDescription(c);
        summary.appendChild(TextUtils.buildHighlightFragment(descriptionText, highlightTerms));

        const table = document.createElement("table");
        table.className = "wiki-facts";

        const birthCell = document.createElement("td");
        birthCell.appendChild(TextUtils.buildHighlightFragment(DateUtils.formatFull(c.nacimiento, currentLang), highlightTerms));
        if (c.estado) {
          const sub = document.createElement("span");
          sub.className = "wiki-fact-sub";
          sub.appendChild(TextUtils.buildHighlightFragment(c.estado, highlightTerms));
          birthCell.appendChild(sub);
        }

        const deathCell = document.createElement("td");
        deathCell.appendChild(TextUtils.buildHighlightFragment(DateUtils.formatFull(c.fallecimiento, currentLang), highlightTerms));
        if (c.lugar) {
          const sub = document.createElement("span");
          sub.className = "wiki-fact-sub";
          sub.appendChild(TextUtils.buildHighlightFragment(c.lugar, highlightTerms));
          deathCell.appendChild(sub);
        }

        const verifCell = document.createElement("td");
        const statusSpan = document.createElement("span");
        statusSpan.className = "verification-status-line";
        statusSpan.appendChild(TextUtils.buildHighlightFragment(c.verificacion || dict.noSource, highlightTerms));
        verifCell.appendChild(statusSpan);

        const tagsWrap = document.createElement("div");
        tagsWrap.className = "source-tags";
        for (const srcTag of splitSources(c.fuente)) {
          const tag = document.createElement("span");
          tag.className = "source-tag";
          tag.appendChild(TextUtils.buildHighlightFragment(srcTag, highlightTerms));
          tagsWrap.appendChild(tag);
        }
        verifCell.appendChild(tagsWrap);

        const rows = [
          { label: dict.birthLabel, cell: birthCell },
          { label: dict.deathLabel, cell: deathCell },
          { label: dict.verificationLabel, cell: verifCell }
        ];

        for (const row of rows) {
          const tr = document.createElement("tr");
          const th = document.createElement("th");
          th.scope = "row";
          th.textContent = row.label;
          tr.append(th, row.cell);
          table.appendChild(tr);
        }

        main.append(titleRow, summary, table);
        card.append(infobox, main, btnClose);
        return card;
      }

      function renderOpenCard(highlightTerms = QueryParser.highlightTerms(QueryParser.parse(state.q))) {
        if (cardCloseTimer) {
          clearTimeout(cardCloseTimer);
          cardCloseTimer = null;
        }

        if (!state.caso) {
          clearCardMediaLoader();
          dom.ensemble.classList.remove("has-card");
          const existingCard = dom.dossierPanel.querySelector(".wiki-card");
          if (existingCard && !prefersReducedMotion() && !existingCard.classList.contains("closing")) {
            existingCard.classList.add("closing");
            cardCloseTimer = setTimeout(() => {
              cardCloseTimer = null;
              if (!state.caso) {
                dom.dossierPanel.innerHTML = "";
              }
            }, 300);
            return;
          }
          dom.dossierPanel.innerHTML = "";
          return;
        }

        const c = Catalog.findById(state.caso);
        if (c) {
          dom.dossierPanel.innerHTML = "";
          dom.dossierPanel.appendChild(buildWikiCard(c, highlightTerms));
          dom.ensemble.classList.add("has-card");
        } else {
          clearCardMediaLoader();
          state.caso = null;
          dom.dossierPanel.innerHTML = "";
          dom.ensemble.classList.remove("has-card");
        }
      }

      function buildSlabItem(c, index, highlightTerms) {
        const item = document.createElement("div");
        item.className = "slab-item";
        item.style.setProperty("--i", String(index));
        item.setAttribute("role", "listitem");

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "slab-row";
        btn.dataset.caseId = c.id;
        const isSelected = state.caso === c.id;
        btn.setAttribute("aria-pressed", String(isSelected));
        if (isSelected) {
          btn.setAttribute("aria-controls", `ficha-${c.id}`);
        }
        btn.addEventListener("click", () => setOpenCase(c.id, { historyMode: "push" }));

        const inscription = document.createElement("span");
        inscription.className = "slab-inscription";

        const name = document.createElement("span");
        name.className = "slab-name";
        name.appendChild(TextUtils.buildHighlightFragment(Catalog.formatName(c), highlightTerms));

        const dates = document.createElement("span");
        dates.className = "slab-dates";
        dates.appendChild(TextUtils.buildHighlightFragment(Catalog.yearSpan(c), highlightTerms));

        inscription.append(name, dates);
        btn.append(inscription);
        item.appendChild(btn);
        return item;
      }

      function renderShaft({ animate = false } = {}) {
        const dict = t();
        const { items, parsed, anyFuzzy } = Catalog.filterAndSort(state);
        const highlightTerms = QueryParser.highlightTerms(parsed);

        updateCounter(items.length, items);
        renderSearchMeta(items, parsed, anyFuzzy);

        const nextSignature = JSON.stringify({
          lang: currentLang,
          orden: state.orden,
          caso: state.caso || "",
          ids: items.map((c) => c.id),
          terms: [...new Set(highlightTerms.map((t) => TextUtils.normalize(t)).filter((t) => t.length >= 2 && !PARTICLES_ES.has(t)))]
        });

        if (nextSignature === lastRenderedShaftSignature) {
          syncSelectionState();
          requestAnimationFrame(syncShaftOutline);
          return highlightTerms;
        }
        lastRenderedShaftSignature = nextSignature;

        dom.shaft.classList.toggle("animate-items", animate);
        dom.shaft.querySelectorAll(".shaft-divider, .shaft-col, .empty-shaft").forEach((el) => el.remove());

        if (!items.length) {
          const empty = document.createElement("div");
          empty.className = "empty-shaft";
          const msg = document.createElement("span");
          msg.textContent = dict.emptyShaft;
          const resetBtn = document.createElement("button");
          resetBtn.type = "button";
          resetBtn.textContent = dict.resetFilters;
          resetBtn.addEventListener("click", () => {
            state.q = "";
            state.estado = "";
            state.orden = DEFAULT_STATE.orden;
            syncControlsFromState();
            renderAll({ animate: true, historyMode: "push" });
            dom.searchToggle.focus();
          });
          empty.append(msg, resetBtn);
          dom.shaft.appendChild(empty);
          requestAnimationFrame(syncShaftOutline);
          return highlightTerms;
        }

        const dividerLeft = document.createElement("div");
        dividerLeft.className = "shaft-divider shaft-divider--left";
        dividerLeft.setAttribute("aria-hidden", "true");

        const dividerRight = document.createElement("div");
        dividerRight.className = "shaft-divider shaft-divider--right";
        dividerRight.setAttribute("aria-hidden", "true");

        dom.shaft.append(dividerLeft, dividerRight);

        const col1 = document.createElement("div");
        col1.className = "shaft-col";
        const col2 = document.createElement("div");
        col2.className = "shaft-col";
        const col3 = document.createElement("div");
        col3.className = "shaft-col";

        const perCol = Math.ceil(items.length / 3);
        items.slice(0, perCol).forEach((c, idx) => col1.appendChild(buildSlabItem(c, idx, highlightTerms)));
        items.slice(perCol, perCol * 2).forEach((c, idx) => col2.appendChild(buildSlabItem(c, idx + perCol, highlightTerms)));
        items.slice(perCol * 2).forEach((c, idx) => col3.appendChild(buildSlabItem(c, idx + perCol * 2, highlightTerms)));

        dom.shaft.append(col1, col2, col3);
        requestAnimationFrame(syncShaftOutline);
        return highlightTerms;
      }

      function renderAll({ animate = false, historyMode = "replace" } = {}) {
        const highlightTerms = renderShaft({ animate });
        renderOpenCard(highlightTerms);
        FilterStorage.write(state);
        UrlState.write(state, { mode: historyMode, route: currentRoute });
      }

      function setSearchOpen(open, { returnFocus = false } = {}) {
        if (currentRoute !== "inicio") return;
        if (!open) {
          closeAllSiteMenus();
          setSearchInfoOpen(false);
        } else {
          setLangOpen(false);
          setA11yOpen(false);
          setGlobalMenuOpen(false);
        }
        dom.searchDrawer.classList.toggle("open", open);
        dom.searchToggle.setAttribute("aria-expanded", String(open));
        if (open) {
          requestAnimationFrame(() => dom.q.focus());
        } else if (returnFocus) {
          dom.searchToggle.focus();
        }
      }

      function applyControlsState({ historyMode = "replace", animate = false } = {}) {
        state.q = dom.q.value;
        dom.btnClearQ.classList.toggle("visible", Boolean(state.q.trim()));
        renderAll({ animate, historyMode });
      }

      function scheduleSearchInput() {
        if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
        dom.btnClearQ.classList.toggle("visible", Boolean(dom.q.value.trim()));
        searchDebounceTimer = setTimeout(() => {
          searchDebounceTimer = null;
          applyControlsState({ historyMode: "replace", animate: false });
        }, 140);
      }

      function bindEvents() {
        window.addEventListener("resize", syncShaftOutline, { passive: true });
        initShaftResizeObserver();

        if (dom.brandRibbon) {
          dom.brandRibbon.addEventListener("error", () => {
            if (dom.brandRibbon.dataset.fallbackApplied) return;
            dom.brandRibbon.dataset.fallbackApplied = "1";
            dom.brandRibbon.replaceWith(DomUtils.buildRibbonFallbackIcon());
          }, { once: true });
        }

        if (dom.heroBannerImg) {
          loadHeroBanner(false);
        }

        if (dom.skipLink) {
          dom.skipLink.addEventListener("click", (e) => {
            e.preventDefault();
            if (currentRoute === "acerca") {
              dom.acercaTitle.focus({ preventScroll: false });
            } else {
              dom.counterText.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
              dom.main.focus({ preventScroll: true });
            }
          });
        }

        document.addEventListener("contextmenu", (e) => {
          if (DomUtils.isMediaTarget(e.target)) {
            e.preventDefault();
          }
        });

        document.addEventListener("dragstart", (e) => {
          if (DomUtils.isMediaTarget(e.target)) {
            e.preventDefault();
          }
        });

        document.addEventListener("touchstart", (e) => {
          if (DomUtils.isMediaTarget(e.target) && e.touches.length === 1) {
            const target = e.target;
            let longPressTriggered = false;
            const release = () => {
              clearTimeout(pressTimer);
              target.removeEventListener("touchend", release);
              target.removeEventListener("touchmove", release);
              target.removeEventListener("touchcancel", release);
            };
            const pressTimer = setTimeout(() => {
              longPressTriggered = true;
              release();
            }, 350);
            const suppressOnce = (ev) => {
              if (longPressTriggered) {
                ev.preventDefault();
              }
            };
            target.addEventListener("touchend", release, { once: true });
            target.addEventListener("touchmove", release, { once: true });
            target.addEventListener("touchcancel", release, { once: true });
            target.addEventListener("contextmenu", suppressOnce, { once: true });
          }
        }, { passive: true });

        window.addEventListener("scroll", () => {
          dom.header.classList.toggle("scrolled", window.scrollY > 8);
        }, { passive: true });

        dom.brandHomeLink.addEventListener("click", (e) => {
          e.preventDefault();
          navigateToRoute("inicio", {
            historyMode: "push",
            focusTarget: currentRoute === "acerca" ? dom.searchToggle : null,
            animate: true
          });
        });

        dom.menuHomeLink.addEventListener("click", (e) => {
          e.preventDefault();
          navigateToRoute("inicio", { historyMode: "push", focusTarget: dom.globalMenuToggle, animate: true });
        });

        dom.menuAboutLink.addEventListener("click", (e) => {
          e.preventDefault();
          navigateToRoute("acerca", { historyMode: "push", focusTarget: dom.acercaTitle, animate: true });
        });

        dom.aboutBackLink.addEventListener("click", (e) => {
          e.preventDefault();
          navigateToRoute("inicio", { historyMode: "push", focusTarget: dom.searchToggle, animate: true });
        });

        dom.langToggle.addEventListener("click", () => {
          setLangOpen(!dom.langPopover.classList.contains("open"));
        });

        dom.langPopover.querySelectorAll("[data-lang]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const nextLang = btn.dataset.lang === "en" ? "en" : "es";
            currentLang = nextLang;
            LangStorage.write(currentLang);
            setLangOpen(false, { returnFocus: true });
            applyLanguageUI();
            syncMenus();
            syncControlsFromState();
            lastRenderedShaftSignature = "";
            renderAll({ animate: false, historyMode: "replace" });
          });
        });

        dom.a11yToggle.addEventListener("click", () => {
          setA11yOpen(!dom.a11yPopover.classList.contains("open"));
        });

        const toggleA11yKey = (key) => {
          a11ySettings[key] = !a11ySettings[key];
          A11yStorage.write(a11ySettings);
          applyA11ySettings();
        };

        dom.a11yLargeText.addEventListener("click", () => toggleA11yKey("largeText"));
        dom.a11yHighContrast.addEventListener("click", () => toggleA11yKey("highContrast"));
        dom.a11yUnderlineLinks.addEventListener("click", () => toggleA11yKey("underlineLinks"));
        dom.a11yReducedMotion.addEventListener("click", () => toggleA11yKey("reducedMotion"));
        dom.a11yReset.addEventListener("click", () => {
          a11ySettings = { ...DEFAULT_A11Y };
          A11yStorage.write(a11ySettings);
          applyA11ySettings();
        });

        dom.searchToggle.addEventListener("click", () => {
          if (currentRoute !== "inicio") return;
          setSearchOpen(!dom.searchDrawer.classList.contains("open"));
        });

        dom.btnSearchInfo.addEventListener("click", (e) => {
          e.stopPropagation();
          setSearchInfoOpen(!dom.searchInfoPopover.classList.contains("open"));
        });

        dom.globalMenuToggle.addEventListener("click", () => {
          const next = !dom.globalMenuPopover.classList.contains("open");
          if (next) {
            setLangOpen(false);
            setA11yOpen(false);
            setSearchOpen(false);
          }
          setGlobalMenuOpen(next);
        });

        document.addEventListener("click", (e) => {
          if (!dom.langPopover.contains(e.target) && !dom.langToggle.contains(e.target)) {
            setLangOpen(false);
          }
          if (!dom.a11yPopover.contains(e.target) && !dom.a11yToggle.contains(e.target)) {
            setA11yOpen(false);
          }
          if (!dom.btnSearchInfo.contains(e.target) && !dom.searchInfoPopover.contains(e.target)) {
            setSearchInfoOpen(false);
          }
          if (!dom.stateMenu.contains(e.target)) {
            stateMenuCtrl.setOpen(false);
          }
          if (!dom.orderMenu.contains(e.target)) {
            orderMenuCtrl.setOpen(false);
          }
          if (!dom.searchDrawer.contains(e.target) && !dom.searchToggle.contains(e.target)) {
            setSearchOpen(false);
          }
          if (!dom.globalMenuPopover.contains(e.target) && !dom.globalMenuToggle.contains(e.target)) {
            setGlobalMenuOpen(false);
          }
        });

        dom.btnClearQ.addEventListener("click", () => {
          if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
          dom.q.value = "";
          applyControlsState({ historyMode: "push", animate: false });
          dom.q.focus();
        });

        dom.btnClear.addEventListener("click", () => {
          if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
          dom.q.value = "";
          state.estado = "";
          state.orden = DEFAULT_STATE.orden;
          syncControlsFromState();
          closeAllSiteMenus();
          setSearchInfoOpen(false);
          renderAll({ animate: true, historyMode: "push" });
          dom.q.focus();
        });

        dom.btnApply.addEventListener("click", () => {
          if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
          applyControlsState({ historyMode: "push", animate: false });
          setSearchOpen(false, { returnFocus: true });
        });

        document.addEventListener("keydown", (e) => {
          if (e.key === "Tab") {
            if (dom.langPopover.classList.contains("open") && trapPopoverFocus(e, dom.langPopover)) return;
            if (dom.a11yPopover.classList.contains("open") && trapPopoverFocus(e, dom.a11yPopover)) return;
            if (dom.globalMenuPopover.classList.contains("open") && trapPopoverFocus(e, dom.globalMenuPopover)) return;
          }

          const isShortcutSearch =
            ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === "k") ||
            (!e.ctrlKey && !e.metaKey && !e.altKey && e.key === "/" && !DomUtils.isEditableTarget(e.target));

          if (isShortcutSearch && currentRoute === "inicio") {
            e.preventDefault();
            setSearchOpen(true);
            return;
          }

          if (e.key === "Escape") {
            if (dom.langPopover.classList.contains("open")) {
              setLangOpen(false, { returnFocus: true });
            } else if (dom.a11yPopover.classList.contains("open")) {
              setA11yOpen(false, { returnFocus: true });
            } else if (searchInfoPopoverOpen()) {
              setSearchInfoOpen(false);
              dom.btnSearchInfo.focus();
            } else if (stateMenuCtrl.isOpen()) {
              stateMenuCtrl.setOpen(false);
              dom.stateMenuToggle.focus();
            } else if (orderMenuCtrl.isOpen()) {
              orderMenuCtrl.setOpen(false);
              dom.orderMenuToggle.focus();
            } else if (dom.globalMenuPopover.classList.contains("open")) {
              setGlobalMenuOpen(false, { returnFocus: true });
            } else if (dom.searchDrawer.classList.contains("open")) {
              setSearchOpen(false, { returnFocus: true });
            } else if (currentRoute === "acerca") {
              navigateToRoute("inicio", { historyMode: "push", focusTarget: dom.globalMenuToggle, animate: true });
            } else if (state.caso) {
              const activeCaseId = state.caso;
              const focusInsideCard = dom.dossierPanel.contains(document.activeElement);
              setOpenCase(activeCaseId, { historyMode: "push", restoreFocus: focusInsideCard });
            }
          }
        });

        function searchInfoPopoverOpen() {
          return dom.searchInfoPopover.classList.contains("open");
        }

        dom.q.addEventListener("input", scheduleSearchInput);

        dom.q.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            if (searchDebounceTimer) clearTimeout(searchDebounceTimer);
            applyControlsState({ historyMode: "push", animate: false });
            setSearchOpen(false, { returnFocus: true });
          }
        });

        window.addEventListener("popstate", () => {
          if (searchDebounceTimer) {
            clearTimeout(searchDebounceTimer);
            searchDebounceTimer = null;
          }
          if (routeTransitionTimer) {
            clearTimeout(routeTransitionTimer);
            routeTransitionTimer = null;
          }
          routeTransitionToken += 1;
          closeAllSiteMenus();
          setLangOpen(false);
          setA11yOpen(false);
          setSearchInfoOpen(false);
          setGlobalMenuOpen(false);
          dom.searchDrawer.classList.remove("open");
          dom.searchToggle.setAttribute("aria-expanded", "false");
          state = UrlState.read();
          currentRoute = UrlState.readRoute();
          applyLanguageUI();
          applyRouteVisibility(currentRoute, { animateEnter: !prefersReducedMotion() });
          focusRouteHeading(currentRoute);
          syncMenus();
          syncControlsFromState();
          renderAll({ animate: false, historyMode: "replace" });
        });
      }

      async function init() {
        currentLang = LangStorage.detectByLocation();
        a11ySettings = A11yStorage.read();
        state = UrlState.read();
        currentRoute = UrlState.readRoute();
        applyLanguageUI();
        syncMenus();
        syncControlsFromState();
        bindEvents();

        applyRouteVisibility(currentRoute, { animateEnter: false });

        try {
          CASES = Catalog.validateAndSanitize(await Catalog.loadRawCases());
          renderAll({ animate: true, historyMode: "replace" });
        } catch (error) {
          console.error("[MemorialApp] No se pudieron cargar los registros.", error);
          dom.pedestalText.setAttribute("role", "alert");
          dom.pedestalText.textContent = currentLang === "en"
            ? "The records could not be loaded. Please try again later."
            : "No se pudieron cargar los registros. Inténtelo de nuevo más tarde.";
        }
      }

      return { init };
    })();

    MemorialApp.init();
