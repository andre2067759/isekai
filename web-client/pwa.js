(() => {
  "use strict";

  const installButton = document.getElementById("installBtn");
  let installPrompt = null;
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

  function notify(message) {
    if (window.EclissiCore?.toast) window.EclissiCore.toast(message);
    else window.alert(message);
  }

  if (installButton && (standalone || window.EclissiAndroid)) installButton.hidden = true;

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    if (installButton) {
      installButton.hidden = false;
      installButton.textContent = "INSTALLA APP";
    }
  });

  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    if (installButton) installButton.hidden = true;
    notify("ECLISSI è stata installata su questo dispositivo.");
  });

  if (installButton) {
    installButton.addEventListener("click", async () => {
      if (installPrompt) {
        const promptEvent = installPrompt;
        installPrompt = null;
        await promptEvent.prompt();
        const choice = await promptEvent.userChoice;
        if (choice?.outcome === "accepted") installButton.hidden = true;
        return;
      }

      const isAndroid = /Android/i.test(navigator.userAgent);
      const isAppleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (isAndroid) {
        notify("Per installare ECLISSI su Android, apri il menu ⋮ di Chrome e scegli «Installa app» oppure «Aggiungi a schermata Home».");
      } else if (isAppleMobile) {
        notify("Su iPhone o iPad, usa Condividi e poi «Aggiungi alla schermata Home». L'installazione ufficiale qui è pensata soprattutto per PC e Android.");
      } else {
        notify("Su PC, usa Chrome o Edge e scegli «Installa ECLISSI» dall'icona nella barra degli indirizzi oppure dal menu del browser.");
      }
    });
  }

  if ("serviceWorker" in navigator && window.isSecureContext) {
    const workerUrl = new URL("./sw.js", window.location.href);
    const scope = new URL("./", window.location.href).pathname;
    window.addEventListener("load", () => {
      navigator.serviceWorker.register(workerUrl.href, { scope }).catch(() => {
        console.info("ECLISSI: service worker non disponibile in questa sessione.");
      });
    });
  }

  function saveBeforeLeaving() {
    const core = window.EclissiCore;
    if (!core || (core.mode !== "game" && core.mode !== "ending") || core.state?.settings?.autosave === false) return;
    // Flush campaign counters, enemy positions and dungeon progress before the browser suspends the page.
    if (typeof window.EclissiCampaign?.saveState === "function") window.EclissiCampaign.saveState();
    else core.saveState(false);
  }
  window.addEventListener("pagehide", saveBeforeLeaving);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveBeforeLeaving();
  });

  window.addEventListener("offline", () => notify("Connessione assente: ECLISSI proverà a continuare dai file salvati offline."));
  window.addEventListener("online", () => notify("Connessione ripristinata."));
})();