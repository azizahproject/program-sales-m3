/* Batch 8. Surat program tambahan 17 Des 2026 (menu Reguler). Memo AP 9279 ada di batch-6.js. */
(function () {
  const pdf = id => ({view: "pdf/" + id + ".pdf", download: "pdf/" + id + ".pdf"});
  function mk(o) {
    const kv = [["Periode program", o.periode], ["Area", o.area], ["Outlet", o.outlet], ["Produk", o.produk],
      ["No. Action Proposal", o.no], ["Periode klaim", o.klaim], ["Batas akhir klaim", o.batas]];
    const p = {
      id: o.id, brand: o.brand, name: o.name, code: o.code, no: o.no, added: "2026-12-17",
      pdf: pdf(o.id), start: o.start, end: o.end, tags: o.tags, keywords: o.keywords,
      blocks: [{title: "Ringkasan", offers: o.offers, kv: kv}, {title: "Mekanisme", list: o.mech}]
    };
    if (o.memos) p.memos = o.memos;
    return p;
  }
  window.BATCHES = (window.BATCHES || []).concat([{
    updated: "2026-12-17 07:00",
    text: "Tambahan 17 Des: 6 program baru dan 3 memorandum (AP 9021, 9098, 9279).",
    programs: [
      mk({
        id: "s7k-kids-disc-retail-des", brand: "Susu 7 Kurma Kids", code: "GT_1111",
        name: "Discount S7K Kids di Retail GRSM 3, 4, 5, 6 Desember 2026",
        no: "BEV/TKK/26/11/9051", start: "2026-11-23", end: "2026-12-27", batas: "28 Maret 2027",
        periode: "23 Nov – 27 Des 2026", area: "Lokal, GRSM 3, 4, 5, 6", outlet: "Channel Retail",
        produk: "Susu 7 Kurma Kids (S7K Kids)", klaim: "23 Nov – 22 Des, 23 – 27 Des 2026",
        tags: ["Retail", "GRSM 3,4,5,6", "Discount"],
        keywords: ["s7k", "s7k kids", "susu 7 kurma kids", "kids", "retail", "discount"],
        offers: [{l: "Beli 20 pcs S7K Kids", b: "Disc Rp380/pcs", s: "Berlaku kelipatan"}],
        mech: [
          "Berlaku untuk channel Retail, area GRSM 3, 4, 5, 6.",
          "Beli 20 pcs ke atas mendapat discount Rp380/pcs. Berlaku kelipatan.",
          "Program di-setting di Matrix.",
          "Bonus outlet dibayarkan lebih dulu oleh CNS/Subdist, kemudian CNS/Subdist klaim ke PT TFJ."
        ]
      }),
      mk({
        id: "aspen-700-retail-gr3456-des", brand: "Aspen", code: "GT_1111",
        name: "Pembelian Aspen 2 Shrink 700ml Disc Rp10.000 Retail, Kuliner, Lokpen (GRSM 3, 4, 5, 6)",
        no: "WAT/ASP/26/11/9021", start: "2026-11-23", end: "2026-12-27", batas: "28 Maret 2027",
        periode: "23 Nov – 27 Des 2026 (W48–52)", area: "Lokal, GRSM 3, 4, 5, 6", outlet: "Retail, Kuliner, Lokpen (all channel Retail)",
        produk: "Aspen 700ml", klaim: "23 Nov – 22 Des, 23 – 27 Des 2026",
        tags: ["Retail", "GRSM 3,4,5,6", "Discount", "Memorandum"],
        keywords: ["aspen", "700ml", "shrink", "diskon", "discount", "retail", "kuliner", "lokpen"],
        offers: [{l: "Beli 2 shrink Aspen 700ml", b: "Diskon Rp10.000", s: "Berlaku kelipatan"}],
        memos: [{
          no: "00175/ZAP4/11/2026/MTFJ",
          summary: "Perubahan judul: diskon Rp8.000 menjadi Rp10.000.",
          changes: ["Judul sekarang: Pembelian Aspen 2 Shrink 700ml Disc Rp10.000 Channel Retail, Kuliner, Lokpen. Sebelumnya disc Rp8.000."],
          pdf: pdf("memo-aspen-700-retail-gr3456-des")
        }],
        mech: [
          "Berlaku untuk channel Retail, Kuliner, Lokpen (all channel Retail), area GRSM 3, 4, 5, 6.",
          "Setiap pembelian Aspen 2 shrink 700ml outlet mendapat diskon Rp10.000.",
          "Potongan price list minimal 2 shrink Rp1.000/shrink (berlaku potongan price list).",
          "Berlaku kelipatan.",
          "Program di-setting di Matrix.",
          "Bonus outlet dibayarkan lebih dulu oleh CNS/Subdist, kemudian CNS/Subdist klaim ke PT OKE."
        ]
      }),
      mk({
        id: "tph-so-gromin-retail-nasional-des", brand: "Teh Pucuk Harum", code: "GT_1111",
        name: "Program TPH 350ml LS di SO, Gromin, Retail Nasional Desember 2026",
        no: "BEV/SUN/26/11/9461", start: "2026-11-23", end: "2026-12-27", batas: "28 Maret 2027",
        periode: "23 Nov – 27 Des 2026", area: "Nasional (GRSM 1–8)", outlet: "SO, Gromin/Grosir, TDP, Retail, Kuliner, Lokpen",
        produk: "TPH 350ml LS", klaim: "23 Nov – 22 Des, 23 – 27 Des 2026",
        tags: ["SO", "Gromin", "Grosir", "Retail", "Nasional", "Bonus produk"],
        keywords: ["tph", "teh pucuk", "350ml", "less sugar", "ls", "bonus", "nasional", "first transaction"],
        offers: [
          {l: "SO: beli 10 karton", b: "Bonus 1 karton", s: "Hanya first transaction"},
          {l: "Gromin/Grosir: beli 3 karton", b: "Bonus 6 botol", s: "Hanya first transaction"},
          {l: "Retail: beli 1 karton", b: "Bonus 1 botol", s: "Hanya first transaction"}
        ],
        mech: [
          "Berlaku untuk channel SO, Gromin/Grosir, TDP, Retail, Kuliner, Lokpen, area GRSM 1–8.",
          "SO: setiap beli 10 karton TPH 350ml LS mendapat bonus 1 karton. Hanya first transaction.",
          "Grosir/Gromin: setiap beli 3 karton TPH 350ml LS mendapat bonus 6 botol. Hanya first transaction.",
          "Retail: setiap beli 1 karton TPH 350ml LS mendapat bonus 1 botol. Hanya first transaction.",
          "Program di-setting di Matrix.",
          "Bonus dibayarkan lebih dulu oleh CNS/Subdist, kemudian CNS/Subdist klaim ke PT TFJ."
        ]
      }),
      mk({
        id: "tph-lychee-bliss-b1g1-retail-jan", brand: "Teh Pucuk Harum", code: "TP_1111",
        name: "TPH Lychee Bliss Buy 1 Get 1 Retail (GRSM 3A, 3B, 3C) Jan 2027",
        no: "BEV/SUN/26/12/9218", start: "2026-12-28", end: "2027-01-30", batas: "1 April 2027",
        periode: "28 Des 2026 – 30 Jan 2027", area: "GRSM 3A, 3B, 3C", outlet: "Channel Retail",
        produk: "TPH Lychee Bliss", klaim: "28 Des 2026 – 27 Jan, 28 – 30 Jan 2027",
        tags: ["Retail", "GRSM 3A,3B,3C", "Beli 1 gratis 1", "Bonus produk"],
        keywords: ["tph", "teh pucuk", "lychee", "lychee bliss", "buy 1 get 1", "b1g1", "bonus", "retail"],
        offers: [{l: "Beli 1 karton TPH Lychee Bliss", b: "Bonus 1 karton", s: "Maks 2 karton bonus per transaksi"}],
        mech: [
          "Berlaku untuk channel Retail, area GRSM 3A, 3B, 3C.",
          "Setiap pembelian 1 karton TPH Lychee Bliss mendapat bonus 1 karton TPH Lychee Bliss.",
          "Maksimal bonus 2 karton per transaksi.",
          "Program di-setting di Matrix."
        ]
      }),
      mk({
        id: "nipis-madu-1l-ikat-target-lm-des-jan", brand: "Nipis Madu", code: "TP_1111",
        name: "Ikat Target Nipis Madu 1L Festive Berhadiah Logam Mulia (Jawa Only)",
        no: "BEV/CSD/26/12/9020", start: "2026-12-07", end: "2027-01-31", batas: "1 April 2027",
        periode: "7 Des 2026 – 31 Jan 2027", area: "GRSM 3, 4, 5, 6", outlet: "SO, Grosir, Gromin, TDP, Mayora Online (list diajukan GRSM)",
        produk: "Nipis Madu 1L", klaim: "7 Des 2026 – 6 Jan, 7 – 31 Jan 2027",
        tags: ["SO", "Grosir", "Gromin", "TDP", "GRSM 3,4,5,6", "Ikat target", "Logam mulia"],
        keywords: ["nipis", "nipis madu", "1l", "1 liter", "ikat target", "logam mulia", "emas", "festive"],
        offers: [
          {l: "Beli ≥2.000 karton", b: "Logam mulia 5 gr"},
          {l: "Beli 1.000–1.999 karton", b: "Logam mulia 2 gr"}
        ],
        mech: [
          "Berlaku untuk channel SO, Grosir, Gromin, TDP, Mayora Online, area GRSM 3, 4, 5, 6.",
          "List outlet diajukan oleh GRSM. Jumlah toko 60: GR 3A 5, GR 3B 9, GR 3C 5, GR 4 7, GR 5A 6, GR 5B 5, GR 6A 13, GR 6B 10.",
          "Beli 2.000 karton ke atas berhadiah logam mulia 5 gr. Beli 1.000–1.999 karton berhadiah logam mulia 2 gr.",
          "Hadiah logam mulia disiapkan oleh Marketing.",
          "Tidak berlaku retur."
        ]
      }),
      mk({
        id: "klh-launching-jaktimsel-jakutpus-des", brand: "Kopi Lepas Haus", code: "GT_1111",
        name: "Perpanjangan Launching Kopi Lepas Haus 300ml Region Jaktimsel dan Jakutpus",
        no: "BEV/CSD/26/11/9098", start: "2026-11-30", end: "2027-01-02", batas: "3 April 2027",
        periode: "30 Nov 2026 – 2 Jan 2027", area: "Jaktimsel dan Jakutpus", outlet: "Retail, Kuliner, Sport, Restaurant, Kantin, Koperasi, TDP Retail, Lokpen, Rumah Makan, Topping Up (data terlampir)",
        produk: "Kopi Lepas Haus (KLH) 300ml", klaim: "30 Nov – 29 Des 2026, 30 Des 2026 – 2 Jan 2027",
        tags: ["Retail", "Jaktimsel", "Jakutpus", "Beli 1 gratis 1", "Display", "Memorandum"],
        keywords: ["klh", "kopi lepas haus", "lepas haus", "300ml", "bonus", "launching", "jaktimsel", "jakutpus", "chiller"],
        offers: [{l: "Beli 1 karton Kopi Lepas Haus", b: "Extra 1 karton", s: "Maks 2 paket (beli 2 karton bonus 2 karton)"}],
        memos: [{
          no: "00520/ZAP4/12/2026/IBDM",
          summary: "Perubahan judul dan area: Jaktimsel dan Jakutpus.",
          changes: [
            "Judul sekarang: Perpanjangan Program Launching KLH 300ml Region Jaktimsel dan Jakutpus (sebelumnya: Jakpus, Jaksel 1 dan Jaksel 2).",
            "Mekanisme poin 2: berlaku untuk outlet area Jaktimsel dan Jakutpus (data terlampir)."
          ],
          pdf: pdf("memo-klh-launching-jaktimsel-jakutpus-des")
        }],
        mech: [
          "Berlaku hanya untuk outlet channel Retail, Kuliner, Sport, Restaurant, Kantin, Koperasi, TDP Retail, Lokpen, Rumah Makan, Topping Up area Jaktimsel dan Jakutpus (data terlampir).",
          "Tidak berlaku untuk outlet channel SO, Gromin, GMM Institusi (group).",
          "Setiap pembelian 1 karton Kopi Lepas Haus mendapat extra 1 karton, maksimal 2 paket (beli 2 karton bonus 2 karton).",
          "Salesman wajib display: 1 karton di chiller (atau cool box) dan 1 karton di rak paling depan (di atas etalase/chiller). Jika tidak ada chiller, masuk cool box atau dipajang di rak depan.",
          "Salesman wajib foto display dengan SFA. SS atau RSM merekap dan melaporkan tiap minggu (data di Ficom Picture Evaluation).",
          "Program di-setting di Matrix dan bonus dicantumkan di invoice.",
          "Subdist/CNS klaim ke PT TFJ setelah program berakhir."
        ]
      })
    ]
  }]);
})();
