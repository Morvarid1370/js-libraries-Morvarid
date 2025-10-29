document.addEventListener("DOMContentLoaded", () => {
        // PRELOAD slide backgrounds to avoid black frames
        const slides = document.querySelectorAll(".slide[data-bg]");
        slides.forEach((el) => {
          const url = el.getAttribute("data-bg");
          const img = new Image();
          img.onload = () => {
            el.style.backgroundImage = `url('${url}')`;
            el.classList.add("is-loaded");
          };
          img.onerror = () => {
            el.classList.add("is-error");
            el.textContent = "Image failed to load";
          };
          img.src = url;
        });

        // Glide slider
        if (window.Glide) {
          Promise.all(
            Array.from(slides).map((el) => {
              return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => {
                  el.style.backgroundImage = `url('${el.dataset.bg}')`;
                  el.classList.add("is-loaded");
                  resolve();
                };
                img.src = el.dataset.bg;
              });
            })
          ).then(() => {
            const glide = new Glide("#city-glide", {
              type: "carousel",
              autoplay: 2200,
              animationDuration: 350,
              rewind: true,
            });
            glide.mount();
          });
        }

        // Lightbox
        if (window.lightbox) {
          lightbox.option({
            fadeDuration: 160,
            resizeDuration: 160,
            wrapAround: true,
            alwaysShowNavOnTouchDevices: true,
          });
        }

        // Leaflet
        const mapEl = document.getElementById("map");
        if (mapEl && window.L) {
          const map = L.map(mapEl, { scrollWheelZoom: false }).setView(
            [48.8566, 2.3522],
            3
          );
          L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors",
          }).addTo(map);
          [
            { name: "Paris", coords: [48.8566, 2.3522] },
            { name: "Tokyo", coords: [35.6762, 139.6503] },
            { name: "New York", coords: [40.7128, -74.006] },
            { name: "Istanbul", coords: [41.0082, 28.9784] },
            { name: "Vancouver", coords: [49.2827, -123.1207] },
            { name: "Dubai", coords: [25.2048, 55.2708] },
          ].forEach((c) =>
            L.marker(c.coords)
              .addTo(map)
              .bindPopup("<b>" + c.name + "</b>")
          );
        } else if (mapEl) {
          mapEl.innerHTML =
            '<div style="padding:16px">Map failed to load. Check your connection and try again.</div>';
        }

        // Chart.js
        const ctx = document.getElementById("costChart");
        if (ctx && window.Chart) {
          new Chart(ctx, {
            type: "doughnut",
            data: {
              labels: [
                "Flights",
                "Hotels",
                "Food",
                "Local travel",
                "Activities",
              ],
              datasets: [
                {
                  data: [45, 25, 12, 8, 10],
                  backgroundColor: [
                    "#38bdf8",
                    "#94a3b8",
                    "#60a5fa",
                    "#22d3ee",
                    "#a78bfa",
                  ],
                  borderWidth: 0,
                },
              ],
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              cutout: "70%",
              plugins: {
                legend: {
                  position: "bottom",
                  labels: { color: "#e5e7eb", boxWidth: 12 },
                },
              },
              animation: { duration: 300 },
            },
          });
        }

        // AOS
        try {
          AOS.init({
            once: false, // هر بار اسکرول می‌کنی دوباره اجرا بشه
            offset: 100, // کمی پایین‌تر از بالا انیمیشن شروع شه
            duration: 1000, // انیمیشن ۱ ثانیه طول بکشه (قشنگ‌تر دیده میشه)
            easing: "ease-out", // حرکت نرم و طبیعی‌تر
          });
          document.documentElement.classList.add("aos-enabled");
        } catch (e) {
          console.warn("AOS failed", e);
        }
      });