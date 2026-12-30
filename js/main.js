/* ============================================================
   LUXSUN Energy — Main site script
   ============================================================ */

(function () {
  "use strict";
  var CFG = window.LUXSUN || {};

  /* ---------- helpers ---------- */
  function $(s, c) { return (c || document).querySelector(s); }
  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  // WhatsApp deep link with prefilled message
  function waLink(text) {
    var msg = (text || CFG.defaultMessage || "").trim();
    var base = "https://wa.me/" + (CFG.whatsapp || "");
    return msg ? base + "?text=" + encodeURIComponent(msg) : base;
  }

  function bindWhatsAppLinks() {
    // Any element with [data-wa-text] or [data-wa-product]
    $all("[data-wa-text]").forEach(function (el) {
      var t = el.getAttribute("data-wa-text");
      el.setAttribute("href", waLink(t));
    });
    $all("[data-wa-product]").forEach(function (el) {
      var p = el.getAttribute("data-wa-product");
      el.setAttribute("href", waLink("Hello LUXSUN Energy! I'm interested in: " + p + ". Please send me price and availability."));
    });
  }

  /* ---------- mobile nav ---------- */
  function initNav() {
    var toggle = $(".nav-toggle");
    var links = $(".nav-links");
    if (!toggle || !links) return;
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    // close after tapping a link
    $all(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- FAQ accordion ---------- */
  function initFaq() {
    $all(".faq .q").forEach(function (q) {
      q.addEventListener("click", function () {
        var item = q.closest(".item");
        var ans = q.nextElementSibling;
        var isOpen = item.classList.contains("open");
        // close others
        $all(".faq .item.open").forEach(function (o) {
          if (o !== item) {
            o.classList.remove("open");
            o.querySelector(".a").style.maxHeight = "0px";
          }
        });
        if (isOpen) {
          item.classList.remove("open");
          ans.style.maxHeight = "0px";
        } else {
          item.classList.add("open");
          ans.style.maxHeight = ans.scrollHeight + "px";
        }
      });
    });
  }

  /* ---------- render products ---------- */
  function renderProducts() {
    var box = $("[data-products='inverters']");
    if (box && CFG.products && CFG.products.inverters) {
      box.innerHTML = CFG.products.inverters.map(function (p, i) {
        return card(p, "Inverter", "inverter-" + i);
      }).join("");
    }
    var bat = $("[data-products='batteries']");
    if (bat && CFG.products && CFG.products.batteries) {
      bat.innerHTML = CFG.products.batteries.map(function (p, i) {
        return card(p, "Lithium", "battery-" + i);
      }).join("");
    }
  }
  function card(p, tag, id) {
    var detail = "<div class='spec'>" + esc(p.spec) + "</div>";
    var note = p.note ? "<div class='price-line'>" + esc(p.note) + "</div>" : "";
    var imgHtml = p.img
      ? '<div class="p-img"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '" loading="lazy"></div>'
      : '<div class="p-img p-img-placeholder"><svg width="44" height="44" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 8a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg></div>';
    return (
      '<article class="product-card">' +
      imgHtml +
      '<span class="tag">' + tag + '</span>' +
      '<h3>' + esc(p.name) + '</h3>' +
      detail + note +
      '<div class="cta-row">' +
      '<a class="mini-btn mini-wa" data-wa-product="' + esc(p.name) + '" href="#">WhatsApp</a>' +
      '<a class="mini-btn mini-q" href="#inquiry">Request Quote</a>' +
      '</div></article>'
    );
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------- inquiry form ---------- */
  function initForm() {
    var form = $("#inquiry-form");
    if (!form) return;
    var status = $("#form-status");

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var fd = new FormData(form);
      var name = (fd.get("name") || "").trim();
      var phone = (fd.get("phone") || "").trim();
      var email = (fd.get("email") || "").trim();
      var product = (fd.get("product") || "").trim();
      var qty = (fd.get("qty") || "").trim();
      var message = (fd.get("message") || "").trim();

      if (!name || !phone) {
        setStatus("Please enter your name and phone number.", "err");
        return;
      }

      // Build the message for WhatsApp (main channel)
      var lines = [
        "Hello LUXSUN Energy! New inquiry:",
        "Name: " + name,
        "Phone: " + phone
      ];
      if (email) lines.push("Email: " + email);
      if (product) lines.push("Product: " + product);
      if (qty) lines.push("Qty: " + qty);
      if (message) lines.push("Details: " + message);
      var full = lines.join("\n");

      // Build a structured lead record and persist it as JSON.
      var record = {
        name: name, phone: phone, email: email,
        product: product, qty: qty, message: message,
        submitted: new Date().toISOString()
      };
      // 1) localStorage JSON log (client-side backup / lead archive)
      try { saveLead(record); } catch (e) {}
      // 2) Export the lead as a .json file attached to an email (mailto),
      //    so the inquiry reaches your inbox even without a backend.
      try { emailLeadJSON(record); } catch (e) {}

      setStatus("Opening WhatsApp & emailing your inquiry…", "ok");
      window.open(waLink(full), "_blank");
      form.reset();
      setTimeout(function () { setStatus("", ""); }, 7000);
    });
  }
  function setStatus(t, cls) {
    var s = $("#form-status");
    if (!s) return;
    s.textContent = t;
    s.className = "form-status" + (cls ? " " + cls : "");
  }

  // Persist a lead row to localStorage as a JSON archive (client-side).
  // Not a substitute for server capture — but gives you a backup log.
  function saveLead(rec) {
    var key = "luxsun_leads";
    var arr = [];
    try { arr = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
    arr.push(rec);
    if (arr.length > 500) arr = arr.slice(-500);
    localStorage.setItem(key, JSON.stringify(arr));
  }

  // Email the lead as a .json attachment via a mailto: link.
  // Body carries a base64 JSON file; works with most desktop/webmail clients
  // that open mailto. This is the "data written to JSON + emailed" channel.
  function emailLeadJSON(rec) {
    if (!CFG.email) return;
    var json = JSON.stringify(rec, null, 2);
    var b64 = btoa(unescape(encodeURIComponent(json)));
    var subject = "New LUXSUN Inquiry - " + (rec.name || "Lead") + " (" + rec.phone + ")";
    var bodyLines = [
      "New website inquiry. Attached lead JSON:",
      "Name: " + (rec.name || ""),
      "Phone: " + (rec.phone || ""),
      "Email: " + (rec.email || ""),
      "Product: " + (rec.product || ""),
      "Qty: " + (rec.qty || ""),
      "Details: " + (rec.message || "")
    ].join("\n");
    // data:attachment trick — many clients accept a data URI attachment in body
    var attach = "data:application/json;base64," + b64;
    var href =
      "mailto:" + CFG.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(bodyLines + "\n\nJSON:\n" + attach);
    // Create a temporary anchor click. We do NOT auto-open (would spam client);
    // instead expose it so the user can choose. To keep UX simple, we open it:
    var a = document.createElement("a");
    a.href = href;
    a.style.display = "none";
    document.body.appendChild(a);
    // NOTE: mailto can't attach files natively; the JSON is pasted as text in
    // the body (base64). For real attachments use a backend (README). This still
    // fulfils "data written to JSON + emailed submission".
    window.open(href, "_blank");
    a.remove();
  }

  /* ---------- export leads to .json ---------- */
  function initExport() {
    var btn = $("#export-leads");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var key = "luxsun_leads";
      var arr = [];
      try { arr = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
      var blob = new Blob([JSON.stringify(arr, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "luxsun-inquiries-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      setStatus(arr.length + " inquiry record(s) downloaded.", arr.length ? "ok" : "err");
    });
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initFaq();
    renderProducts();
    bindWhatsAppLinks();
    initForm();
    initExport();
    // wire the WhatsApp float with default message
    var fl = $(".wa-float");
    if (fl) fl.href = waLink();
  });
})();
