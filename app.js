import { ComponentRegistry, DOMRenderer, AioApp } from "@aio-ui/core";
import { HashRouter } from "@aio-ui/router";
import { HttpService } from "@aio-ui/http-service";
import { AnimationsService } from "@aio-ui/animations";

/** Generated from preset.json — edit the preset, not this file. */
const PRESET = {
  "id": "kulitnusantara-com",
  "presetSchema": 1,
  "engine": {
    "range": "^0.3.4",
    "resolved": "0.3.4"
  },
  "model": "store",
  "theme": "default",
  "colorTheme": "Pomegrade",
  "colorMode": "light",
  "site": {
    "name": "kulitnusantara.com",
    "locale": "id",
    "tagline": "Kerajinan kulit asli buatan tangan pengrajin lokal Bandung.",
    "seo": {
      "title": "Kulit Nusantara | Kerajinan Kulit Asli Buatan Pengrajin Lokal",
      "description": "Dompet, sepatu, dan ikat pinggang kulit asli buatan pengrajin lokal Bandung. Jahitan rapi, bahan pilihan, dikirim ke seluruh Indonesia.",
      "keywords": [
        "kerajinan kulit",
        "dompet kulit asli",
        "sepatu kulit",
        "ikat pinggang kulit",
        "kulit asli Bandung",
        "produk kulit lokal"
      ]
    }
  },
  "pages": [
    {
      "id": "home",
      "route": "/",
      "label": "Beranda",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "kulitnusantara.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Produk",
                "href": "/produk"
              },
              {
                "label": "Keranjang",
                "href": "/keranjang"
              },
              {
                "label": "Checkout",
                "href": "/checkout"
              }
            ]
          }
        },
        "div#hero": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Kulit Asli, Buatan Tangan Pengrajin Nusantara",
              "description": "Dompet, sepatu, dan ikat pinggang kulit asli yang dibuat satu per satu oleh pengrajin lokal. Setiap jahitan dikerjakan dengan teliti agar awet dan nyaman dipakai setiap hari.",
              "imageUrl": "",
              "actions": [
                {
                  "label": "Hubungi Kami",
                  "href": "/produk"
                }
              ]
            }
          ]
        },
        "div#benefits": {
          "builder": "carousel",
          "isRoot": true,
          "config": {
            "animation": "slide"
          },
          "content": [
            {
              "title": "Kulit Asli Pilihan",
              "desc": "Kami memakai kulit sapi dan kulit kambing berkualitas tinggi yang dipilih langsung oleh pengrajin, sehingga teksturnya kuat, halus, dan semakin indah seiring waktu.",
              "image": ""
            },
            {
              "title": "Jahitan Tangan Pengrajin Lokal",
              "desc": "Setiap produk dijahit dan dirapikan oleh pengrajin berpengalaman di Bandung, bukan hasil produksi massal. Hasilnya rapi, kuat, dan punya karakter tersendiri.",
              "image": ""
            },
            {
              "title": "Awet Bertahun-tahun",
              "desc": "Konstruksi jahitan, lapisan dalam, dan aksesori logam dipilih agar tahan pemakaian harian. Dengan perawatan sederhana, produk kulit Anda bisa menemani lama.",
              "image": ""
            },
            {
              "title": "Dikirim ke Seluruh Indonesia",
              "desc": "Pesanan dikemas aman dan dikirim ke seluruh Indonesia. Butuh bantuan memilih ukuran atau model? Tim kami siap membantu lewat email.",
              "image": ""
            }
          ]
        },
        "section#faq": {
          "content": {
            "h2.title": {
              "content": "Pertanyaan yang Sering Diajukan"
            },
            "div#faq": {
              "builder": "accordion",
              "isRoot": true,
              "config": {
                "appearance": "compact",
                "autoClose": true
              },
              "content": [
                {
                  "title": "Apakah produknya benar-benar kulit asli?",
                  "description": "Ya, seluruh produk Kulit Nusantara dibuat dari kulit asli pilihan. Kami tidak menggunakan kulit sintetis, sehingga tekstur dan daya tahannya berbeda dari produk biasa."
                },
                {
                  "title": "Bagaimana cara merawat produk kulit?",
                  "description": "Cukup bersihkan dengan kain kering atau sedikit lembap, lalu angin-anginkan. Hindari sinar matahari langsung dan air dalam waktu lama. Sesekali gunakan pelembap khusus kulit agar tetap lentur."
                },
                {
                  "title": "Berapa lama proses pengiriman?",
                  "description": "Pesanan biasanya diproses dalam 1–3 hari kerja sebelum dikirim. Lama pengiriman tergantung kota tujuan dan layanan ekspedisi yang dipilih saat checkout."
                },
                {
                  "title": "Bisakah pesan ukuran atau nama khusus?",
                  "description": "Bisa. Untuk ukuran sepatu, panjang ikat pinggang, atau tambahan inisial nama, silakan hubungi kami lewat email sebelum memesan agar pengrajin bisa menyesuaikannya."
                },
                {
                  "title": "Bagaimana jika ukuran tidak pas?",
                  "description": "Untuk sepatu dan ikat pinggang, penukaran ukuran dapat diajukan maksimal 3 hari setelah paket diterima, selama produk belum pernah dipakai dan kemasannya masih lengkap."
                }
              ]
            }
          }
        },
        "div#cta": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Temukan Kerajinan Kulit Favorit Anda",
              "description": "Jelajahi koleksi dompet, sepatu, dan ikat pinggang buatan pengrajin lokal, lalu pilih yang paling cocok untuk gaya harian atau hadiah untuk orang terkasih.",
              "imageUrl": "",
              "actions": [
                {
                  "label": "Hubungi Kami",
                  "href": "/produk"
                }
              ]
            }
          ]
        }
      },
      "modules": [
        "animations",
        "http"
      ]
    },
    {
      "id": "catalog",
      "route": "/produk",
      "label": "Produk",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "kulitnusantara.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Produk",
                "href": "/produk"
              },
              {
                "label": "Keranjang",
                "href": "/keranjang"
              },
              {
                "label": "Checkout",
                "href": "/checkout"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Katalog Produk Kulit Nusantara",
              "description": "Pilih dompet, sepatu, atau ikat pinggang kulit asli yang dibuat dengan tangan oleh pengrajin lokal. Semua produk ready stock dan bisa dikirim ke seluruh Indonesia.",
              "imageUrl": ""
            }
          ]
        },
        "div#products": {
          "builder": "product-card-grid",
          "isRoot": true,
          "content": [
            {
              "id": "dompet-braga",
              "title": "Dompet Braga",
              "price": "185000",
              "category": "Dompet",
              "description": "Dompet kulit sapi asli, jahitan tangan.",
              "imageUrl": "https://picsum.photos/seed/dompet/600/600"
            },
            {
              "id": "sepatu-priangan",
              "title": "Sepatu Priangan",
              "price": "420000",
              "category": "Sepatu",
              "description": "Sepatu kulit dengan sol karet.",
              "imageUrl": "https://picsum.photos/seed/sepatu/600/600"
            }
          ]
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "product",
      "route": "/produk/:id",
      "label": "Detail Produk",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "kulitnusantara.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Produk",
                "href": "/produk"
              },
              {
                "label": "Keranjang",
                "href": "/keranjang"
              },
              {
                "label": "Checkout",
                "href": "/checkout"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Detail Produk",
              "description": "Setiap produk Kulit Nusantara dikerjakan dengan tangan oleh pengrajin lokal menggunakan kulit asli pilihan. Simak spesifikasi, cara perawatan, dan pilihan pengiriman di bawah ini.",
              "imageUrl": ""
            }
          ]
        },
        "div#product": {
          "builder": "product-detail",
          "isRoot": true,
          "content": [
            {
              "title": "Kualitas yang Bisa Diperiksa",
              "description": "Lihat bahan kulit, jenis jahitan, dan detail aksesori pada setiap foto. Jika ada pertanyaan tentang bahan atau ukuran sebelum membeli, kirim email ke halo@kulitnusantara.com.",
              "price": "Semua produk mulai Rp 55.000",
              "imageUrl": ""
            }
          ]
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "cart",
      "route": "/keranjang",
      "label": "Keranjang",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "kulitnusantara.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Produk",
                "href": "/produk"
              },
              {
                "label": "Keranjang",
                "href": "/keranjang"
              },
              {
                "label": "Checkout",
                "href": "/checkout"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Keranjang Belanja",
              "description": "Periksa kembali produk kulit pilihan Anda, jumlah, dan totalnya sebelum melanjutkan ke checkout. Pastikan ukuran sepatu atau ikat pinggang sudah sesuai.",
              "imageUrl": ""
            }
          ]
        },
        "div#cart": {
          "builder": "table",
          "isRoot": true,
          "content": [
            {
              "title": "Ringkasan Keranjang",
              "description": "Setiap produk dikemas aman dengan lapisan kertas dan kotak daur ulang. Produk ready stock diproses dalam 1–3 hari kerja sebelum dikirim.",
              "price": "Ongkir dihitung saat checkout",
              "imageUrl": ""
            },
            {
              "title": "Butuh Bantuan Sebelum Membayar?",
              "description": "Jika ragu soal ukuran atau stok, hubungi kami lewat email sebelum menyelesaikan pesanan agar pengrajin bisa menyiapkan produk yang tepat.",
              "price": "Layanan konsultasi gratis",
              "imageUrl": ""
            }
          ]
        }
      },
      "modules": [
        "http"
      ]
    },
    {
      "id": "checkout",
      "route": "/checkout",
      "label": "Checkout",
      "content": {
        "div#menu": {
          "builder": "menu",
          "isRoot": true,
          "config": {
            "position": "top"
          },
          "content": {
            "brand": {
              "label": "kulitnusantara.com",
              "href": "/"
            },
            "navigations": [
              {
                "label": "Beranda",
                "href": "/"
              },
              {
                "label": "Produk",
                "href": "/produk"
              },
              {
                "label": "Keranjang",
                "href": "/keranjang"
              },
              {
                "label": "Checkout",
                "href": "/checkout"
              }
            ]
          }
        },
        "div#intro": {
          "builder": "section",
          "isRoot": true,
          "content": [
            {
              "title": "Checkout Pesanan",
              "description": "Lengkapi nama, alamat pengiriman, dan nomor telepon penerima. Setelah pesanan dikirim, kami akan mengonfirmasi total pembayaran dan nomor resi melalui email.",
              "imageUrl": ""
            }
          ]
        },
        "div#checkout": {
          "builder": "form",
          "isRoot": true,
          "content": {
            "config": {
              "id": "checkout",
              "multistep": true,
              "cascading": true,
              "calculation": true
            },
            "schema": []
          }
        }
      },
      "modules": [
        "http"
      ]
    }
  ],
  "data": [
    {
      "id": "content",
      "sheet": "content",
      "endpoint": "https://script.google.com/macros/s/AKfycbztgDPscGw11G9qSjT5EAMz0SHThHb-A68eKkgmcOiMwZTNZhdeo-N8nmj-eEIle6G8/exec",
      "params": {
        "apiKey": "CMSeekl04ENrzyQOIsUGJQkEd-9vmBUwYm9b"
      }
    },
    {
      "id": "homepage",
      "sheet": "homepage",
      "endpoint": "https://script.google.com/macros/s/AKfycbztgDPscGw11G9qSjT5EAMz0SHThHb-A68eKkgmcOiMwZTNZhdeo-N8nmj-eEIle6G8/exec",
      "params": {
        "apiKey": "CMSeekl04ENrzyQOIsUGJQkEd-9vmBUwYm9b"
      }
    },
    {
      "id": "products",
      "sheet": "products",
      "endpoint": "https://script.google.com/macros/s/AKfycbztgDPscGw11G9qSjT5EAMz0SHThHb-A68eKkgmcOiMwZTNZhdeo-N8nmj-eEIle6G8/exec",
      "params": {
        "apiKey": "CMSeekl04ENrzyQOIsUGJQkEd-9vmBUwYm9b"
      }
    }
  ],
  "wizard": {
    "answers": {
      "web-type": "ecommerce",
      "web-name": "kulitnusantara.com",
      "web-reason": "menjual kerajinan kulit asli buatan pengrajin lokal: dompet, sepatu, dan ikat pinggang",
      "web-author": "Budi Santoso",
      "contact-email": "halo@kulitnusantara.com",
      "contact-company": "Kulit Nusantara",
      "address-jalan": "jl. braga no.14",
      "address-propinsi": "12",
      "address-kota": "171",
      "address-kecamatan": "2037",
      "address-kelurahan": "27380",
      "address-kodepos": "16670",
      "confirmation": true
    },
    "generatedAt": "2026-12-19T08:24:31.367Z"
  }
};

function homepageRow(record, column) {
  if (!record || column === undefined || column === null) return "";
  const value = record[column];
  return value === undefined || value === null ? "" : value;
}

/** Same cache key HttpService._constructCacheKey() builds for a GET query. */
function homepageCacheKey(query) {
  const parts = Object.entries(query || {})
    .filter(([, value]) => value !== undefined && value !== null)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, value]) => key + "-" + String(value));
  return (parts.join("|") || "root") + "-get";
}

/**
 * Writes the build-time envelope into localStorage under the key HttpService asks
 * for. Must run BEFORE the HttpService instance is created: its constructor clears
 * the namespace when the expiry marker is missing or stale.
 */
function homepageSeed(seed) {
  if (!seed || !seed.prefix || !Array.isArray(seed.queries)) return;
  try {
    const ttl = (seed.ttlDays || 1) * 24 * 3600 * 1000;
    const now = Date.now();
    const marker = seed.prefix + ":expired-time";
    const known = Number(localStorage.getItem(marker) || 0);
    const fresh = known > now;
    if (!fresh) localStorage.setItem(marker, String(now + ttl));
    const expire = fresh ? known : now + ttl;
    seed.queries.forEach((entry) => {
      const key = seed.prefix + ":" + homepageCacheKey(entry.query);
      if (localStorage.getItem(key)) return;
      localStorage.setItem(key, JSON.stringify({ data: entry.envelope, expire }));
    });
  } catch (error) {
    console.warn("[homepage] seed skipped", error);
  }
}

/** The CMS sometimes echoes the header labels as data[0]; never treat that as a node. */
function homepageHeaderRow(row) {
  return String(homepageRow(row, "key")) === "key" || String(homepageRow(row, "component")) === "component";
}

function homepageAt(root, path) {
  let current = root;
  for (const segment of path || []) {
    if (current === null || current === undefined) return null;
    current = current[segment];
  }
  return current;
}

/** Patches the AST by composite key: text → node.content, imageUrl → attrs.src, item → payload fields. */
function homepageApply(page, plan, rows) {
  const byKey = {};
  (rows || []).forEach((row) => {
    if (homepageHeaderRow(row)) return;
    const key = String(homepageRow(row, "key") || "").trim();
    if (key) byKey[key] = row;
  });
  (plan || []).forEach((entry) => {
    const row = byKey[entry.key];
    if (!row) return;
    const target = homepageAt(page, entry.path);
    if (!target || typeof target !== "object") return;
    const text = String(homepageRow(row, "text"));
    const image = String(homepageRow(row, "imageUrl"));
    if (entry.kind === "item") {
      const fields = entry.fields || { name: "title", text: "description", image: "image" };
      const name = String(homepageRow(row, "name"));
      if (name !== "" && fields.name) target[fields.name] = name;
      if (text !== "" && fields.text) target[fields.text] = text;
      if (image !== "" && fields.image) target[fields.image] = image;
      return;
    }
    if (text !== "") target.content = text;
    if (image !== "") {
      target.attrs = target.attrs || {};
      target.attrs.src = image;
    }
  });
}

async function homepageHydrate(page, plan, http, query) {
  if (!http || !query || !Array.isArray(plan) || !plan.length) return;
  let payload;
  try {
    payload = await http.get(query);
  } catch (error) {
    console.warn("[homepage]", query.sheetName, error);
    return;
  }
  if (!payload || payload.success === false || !Array.isArray(payload.data)) return;
  // An empty sheet keeps the seed copy: an owner who cleared the sheet has
  // edited the site, it has not broken it.
  homepageApply(page, plan, payload.data);
}

/** Fills one catalogue list node from its Sheet; baked rows stay on failure/empty. */
async function catalogueHydrate(pages, specs, http) {
  if (!http || !Array.isArray(specs)) return;
  for (const spec of specs) {
    let payload;
    try {
      payload = await http.get(spec.query);
    } catch (error) {
      console.warn("[catalogue]", spec.query && spec.query.sheetName, error);
      continue;
    }
    if (!payload || payload.success === false || !Array.isArray(payload.data) || !payload.data.length) continue;
    const page = pages[spec.route];
    const node = page && page[spec.node];
    if (!node || typeof node !== "object") continue;
    node.content = spec.shape === "items" ? { items: payload.data } : spec.shape === "data" ? { data: payload.data } : payload.data;
  }
}


const assets = {
  modules: {
  "@aio-ui/accordion": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/accordion.js"),
  "@aio-ui/animations": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/animations.js"),
  "@aio-ui/base": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/base.js"),
  "@aio-ui/carousel": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/carousel.js"),
  "@aio-ui/core": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/core.js"),
  "@aio-ui/form": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form.js"),
  "@aio-ui/form/calculation-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form/calculation-adapter.js"),
  "@aio-ui/form/cascade-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form/cascade-adapter.js"),
  "@aio-ui/form/multistep-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form/multistep-adapter.js"),
  "@aio-ui/form/validation-adapter": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/form/validation-adapter.js"),
  "@aio-ui/http-service": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/http-service.js"),
  "@aio-ui/input": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/input.js"),
  "@aio-ui/menu": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/menu.js"),
  "@aio-ui/message": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/message.js"),
  "@aio-ui/product": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/product.js"),
  "@aio-ui/router": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/router.js"),
  "@aio-ui/section": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/section.js"),
  "@aio-ui/table": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/table.js"),
  "@aio-ui/theme": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme.js"),
  "@aio-ui/theme-default": () => import("https://cdn.jsdelivr.net/gh/sieteminerva/AIO-UI@v0.3.4/theme-default.js")
  },
  // Stylesheets are linked in index.html; the registry reads the same specifiers
  // from the injected links, so this map stays empty on purpose.
  styles: {},
};

const registry = new ComponentRegistry(assets);
registry.register("accordion", () => ({ path: "@aio-ui/accordion" }));
registry.register("carousel", () => ({ path: "@aio-ui/carousel" }));
registry.register("form", (data) => { const payload = data?.content ?? data; return { path: "@aio-ui/form", export: "FormBuilder", config: payload?.config, schema: payload?.schema ?? payload, modules: [{ id: "calculation", path: "@aio-ui/form/calculation-adapter", export: "calculationFormAdapter" }, { id: "cascade", path: "@aio-ui/form/cascade-adapter", export: "cascadeFormAdapter" }, { id: "input", path: "@aio-ui/form", export: "inputFormAdapter" }, { id: "message", path: "@aio-ui/message", export: "messageFormAdapter" }, { id: "multistep", path: "@aio-ui/form/multistep-adapter", export: "multistepFormAdapter" }, { id: "validation", path: "@aio-ui/form/validation-adapter", export: "validationFormAdapter" }] }; });
registry.register("menu", () => ({ path: "@aio-ui/menu" }));
registry.register("message", () => ({ path: "@aio-ui/message" }));
registry.register("product-card-grid", () => ({ path: "@aio-ui/product", export: "ProductGridBuilder" }));
registry.register("product-detail", () => ({ path: "@aio-ui/product", export: "ProductDetailBuilder" }));
registry.register("section", () => ({ path: "@aio-ui/section" }));
registry.register("table", () => ({ path: "@aio-ui/table" }));
const HOMEPAGE_SEED = {"prefix":"aio:kulitnusantara-com:0.3.4:2026-12-19T08:24:31.367Z","ttlDays":1,"queries":[{"query":{"sheetName":"homepage","limit":100,"apiKey":"CMSeekl04ENrzyQOIsUGJQkEd-9vmBUwYm9b"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"key":"menu:menu","component":"menu","name":"menu"},{"key":"section:hero","component":"section","name":"hero"},{"key":"section:hero:1","component":"section","name":"Kulit Asli, Buatan Tangan Pengrajin Nusantara","text":"Dompet, sepatu, dan ikat pinggang kulit asli yang dibuat satu per satu oleh pengrajin lokal. Setiap jahitan dikerjakan dengan teliti agar awet dan nyaman dipakai setiap hari."},{"key":"carousel:benefits","component":"carousel","name":"benefits"},{"key":"carousel:benefits:1","component":"carousel","name":"Kulit Asli Pilihan","text":"Kami memakai kulit sapi dan kulit kambing berkualitas tinggi yang dipilih langsung oleh pengrajin, sehingga teksturnya kuat, halus, dan semakin indah seiring waktu."},{"key":"carousel:benefits:2","component":"carousel","name":"Jahitan Tangan Pengrajin Lokal","text":"Setiap produk dijahit dan dirapikan oleh pengrajin berpengalaman di Bandung, bukan hasil produksi massal. Hasilnya rapi, kuat, dan punya karakter tersendiri."},{"key":"carousel:benefits:3","component":"carousel","name":"Awet Bertahun-tahun","text":"Konstruksi jahitan, lapisan dalam, dan aksesori logam dipilih agar tahan pemakaian harian. Dengan perawatan sederhana, produk kulit Anda bisa menemani lama."},{"key":"carousel:benefits:4","component":"carousel","name":"Dikirim ke Seluruh Indonesia","text":"Pesanan dikemas aman dan dikirim ke seluruh Indonesia. Butuh bantuan memilih ukuran atau model? Tim kami siap membantu lewat email."},{"key":"faq","name":"faq"},{"key":"faq:title","name":"title","text":"Pertanyaan yang Sering Diajukan"},{"key":"accordion:faq","component":"accordion","name":"faq"},{"key":"accordion:faq:1","component":"accordion","name":"Apakah produknya benar-benar kulit asli?","text":"Ya, seluruh produk Kulit Nusantara dibuat dari kulit asli pilihan. Kami tidak menggunakan kulit sintetis, sehingga tekstur dan daya tahannya berbeda dari produk biasa."},{"key":"accordion:faq:2","component":"accordion","name":"Bagaimana cara merawat produk kulit?","text":"Cukup bersihkan dengan kain kering atau sedikit lembap, lalu angin-anginkan. Hindari sinar matahari langsung dan air dalam waktu lama. Sesekali gunakan pelembap khusus kulit agar tetap lentur."},{"key":"accordion:faq:3","component":"accordion","name":"Berapa lama proses pengiriman?","text":"Pesanan biasanya diproses dalam 1–3 hari kerja sebelum dikirim. Lama pengiriman tergantung kota tujuan dan layanan ekspedisi yang dipilih saat checkout."},{"key":"accordion:faq:4","component":"accordion","name":"Bisakah pesan ukuran atau nama khusus?","text":"Bisa. Untuk ukuran sepatu, panjang ikat pinggang, atau tambahan inisial nama, silakan hubungi kami lewat email sebelum memesan agar pengrajin bisa menyesuaikannya."},{"key":"accordion:faq:5","component":"accordion","name":"Bagaimana jika ukuran tidak pas?","text":"Untuk sepatu dan ikat pinggang, penukaran ukuran dapat diajukan maksimal 3 hari setelah paket diterima, selama produk belum pernah dipakai dan kemasannya masih lengkap."},{"key":"section:cta","component":"section","name":"cta"},{"key":"section:cta:1","component":"section","name":"Temukan Kerajinan Kulit Favorit Anda","text":"Jelajahi koleksi dompet, sepatu, dan ikat pinggang buatan pengrajin lokal, lalu pilih yang paling cocok untuk gaya harian atau hadiah untuk orang terkasih."}],"fields":[{"title":"key","type":"text"},{"title":"component","type":"text"},{"title":"name","type":"text"},{"title":"text","type":"textarea"},{"title":"imageUrl","type":"url"},{"title":"timestamp","type":"text"}],"meta":{"totalItems":18,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}},{"query":{"sheetName":"products","limit":100,"apiKey":"CMSeekl04ENrzyQOIsUGJQkEd-9vmBUwYm9b"},"envelope":{"success":true,"message":"Data retrieved successfully.","data":[{"id":"dompet-braga","title":"Dompet Braga","price":"185000","category":"Dompet","description":"Dompet kulit sapi asli, jahitan tangan.","imageUrl":"https://picsum.photos/seed/dompet/600/600"},{"id":"sepatu-priangan","title":"Sepatu Priangan","price":"420000","category":"Sepatu","description":"Sepatu kulit dengan sol karet.","imageUrl":"https://picsum.photos/seed/sepatu/600/600"}],"fields":[{"title":"id","type":"text"},{"title":"title","type":"text"},{"title":"price","type":"number"},{"title":"category","type":"text"},{"title":"description","type":"textarea"},{"title":"imageUrl","type":"url"}],"meta":{"totalItems":2,"itemsPerPage":100,"currentPage":1,"totalPages":1,"links":{}}}}]};
homepageSeed(HOMEPAGE_SEED);
const CACHE_PREFIX = "aio:kulitnusantara-com:0.3.4:2026-12-19T08:24:31.367Z";
const HOMEPAGE_QUERY = {"sheetName":"homepage","limit":100,"apiKey":"CMSeekl04ENrzyQOIsUGJQkEd-9vmBUwYm9b"};
const CATALOGUE_PLAN = {"route":"produk","node":"div#products","shape":"list","query":{"sheetName":"products","limit":100,"apiKey":"CMSeekl04ENrzyQOIsUGJQkEd-9vmBUwYm9b"}};
const httpService = new HttpService({ url: PRESET.data[0].endpoint, cacheEnabled: true, cachePrefix: CACHE_PREFIX, cacheTtlDays: 1, delay: 0 });
const DETAIL_PLAN = {"route":"produk","node":"div#products","page":"/produk/:id","detail":"div#product","shape":"record","key":"id","open":"config"};

/** A page's hash route: its path without slashes ('/produk' to 'produk'); home falls back to its id. */
const pageRoute = (page) => (String(page.route || "").split("/").filter(Boolean).join("/") || page.id).toLowerCase();
// A template page ('/produk/:id') is cloned per record at runtime and never answers a route on
// its own, so it stays out of the page map; every other key is the router's normalised form.
const pages = Object.fromEntries(
  PRESET.pages.filter((page) => !pageRoute(page).includes(":")).map((page) => [pageRoute(page), page.content]),
);
// Menu links route through the hash router: the menu builder's default onNavigate reports
// every link as already handled by the host, so its click handler stops before navigating.
const wireMenu = (content) => {
  const menu = content && content["div#menu"];
  if (menu && menu.builder === "menu") menu.config = Object.assign({}, menu.config, { onNavigate: () => false });
};
PRESET.pages.forEach((page) => wireMenu(page.content));

/**
 * The home page AST is already straight data in PRESET. The cache is seeded
 * first, so the read is a hit until TTL; a slow or failed source keeps the seed
 * copy embedded in the AST. Rows patch nodes by composite key (no marker attributes).
 */
const HOMEPAGE_PAGE_ID = "home";
const homepagePlan = [
  {
    "key": "menu:menu",
    "path": [
      "div#menu"
    ],
    "kind": "node"
  },
  {
    "key": "section:hero",
    "path": [
      "div#hero"
    ],
    "kind": "node"
  },
  {
    "key": "section:hero:1",
    "path": [
      "div#hero",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "imageUrl"
    }
  },
  {
    "key": "carousel:benefits",
    "path": [
      "div#benefits"
    ],
    "kind": "node"
  },
  {
    "key": "carousel:benefits:1",
    "path": [
      "div#benefits",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "key": "carousel:benefits:2",
    "path": [
      "div#benefits",
      "content",
      1
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "key": "carousel:benefits:3",
    "path": [
      "div#benefits",
      "content",
      2
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "key": "carousel:benefits:4",
    "path": [
      "div#benefits",
      "content",
      3
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "desc",
      "image": "image"
    }
  },
  {
    "key": "faq",
    "path": [
      "section#faq"
    ],
    "kind": "node"
  },
  {
    "key": "faq:title",
    "path": [
      "section#faq",
      "content",
      "h2.title"
    ],
    "kind": "node"
  },
  {
    "key": "accordion:faq",
    "path": [
      "section#faq",
      "content",
      "div#faq"
    ],
    "kind": "node"
  },
  {
    "key": "accordion:faq:1",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "key": "accordion:faq:2",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      1
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "key": "accordion:faq:3",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      2
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "key": "accordion:faq:4",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      3
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "key": "accordion:faq:5",
    "path": [
      "section#faq",
      "content",
      "div#faq",
      "content",
      4
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "image"
    }
  },
  {
    "key": "section:cta",
    "path": [
      "div#cta"
    ],
    "kind": "node"
  },
  {
    "key": "section:cta:1",
    "path": [
      "div#cta",
      "content",
      0
    ],
    "kind": "item",
    "fields": {
      "name": "title",
      "text": "description",
      "image": "imageUrl"
    }
  }
];
const homepageReady = homepageHydrate(pages[HOMEPAGE_PAGE_ID], homepagePlan, httpService, HOMEPAGE_QUERY);
const catalogueReady = catalogueHydrate(pages, CATALOGUE_PLAN, httpService);


/**
 * One page definition per route. A node's "builder" names the component the node IS —
 * it is not a dependency list, and a component mounted from an onCreated hook is
 * invisible to a content walk, so each page declares what it needs in "requires".
 * The page tree itself stays in source.pages; the definition owns the route contract.
 */
const pageDefinitions = [
  {
    "route": "home",
    "requires": [
      "accordion",
      "carousel",
      "menu",
      "section"
    ]
  },
  {
    "route": "produk",
    "requires": [
      "menu",
      "product-card-grid",
      "section"
    ]
  },
  {
    "route": "produk/:id",
    "requires": [
      "menu",
      "product-detail",
      "section"
    ]
  },
  {
    "route": "keranjang",
    "requires": [
      "menu",
      "section",
      "table"
    ]
  },
  {
    "route": "checkout",
    "requires": [
      "form",
      "menu",
      "section"
    ]
  }
];

/**
 * A node carrying a builder name is either the component itself or a host box.
 *
 * Default: the component OWNS the element. The renderer builds the root for
 * isRoot: true and moves the key's id/classes/attrs onto it, so a generated page
 * carries no empty wrapper div per block. This is the same shape AioApp emits for
 * a page block.
 *
 * isRoot: false asks for a host: the renderer creates the key's element and the
 * bridge below mounts the component inside it. An onCreated hook also keeps the
 * host, because the hook was handed that element and owns its mount.
 */
function mount(owner) {
  if (Array.isArray(owner)) { owner.forEach(mount); return; }
  if (!owner || typeof owner !== "object") return;
  if (typeof owner.builder === "string") {
    if (owner.isRoot !== false && typeof owner.onCreated !== "function") {
      owner.isRoot = true;
      mount(owner.content);
      return;
    }
    const name = owner.builder;
    const host = owner.onCreated;
    owner.onCreated = (el, render, build) => {
      if (typeof host === "function") host(el, render, build);
      const child = build(name, owner);
      if (child && child !== el && !el.contains(child)) el.appendChild(child);
    };
    return;
  }
  for (const value of Object.values(owner)) mount(value);
}
PRESET.pages.forEach((page) => mount(page.content));

class SiteRouter extends HashRouter {
  parseUrlHash() {
    const [path, query] = window.location.hash.split("?");
    const theme = new URLSearchParams(query || "").get("theme")
      || this._normalizeTheme(localStorage.getItem("active_theme")) || this.currentThemeId || "default";
    const route = this._path(path);
    if (!route) return this.redirect(this.defaultRoute, theme);
    if (!pages[route]) return this._miss(route, theme);
    this.currentThemeId = theme;
    localStorage.setItem("active_theme", theme);
    return { route, theme, fragment: "" };
  }

  navigate(routeId, themeId, fragmentId = "") {
    const route = this._path(routeId);
    const theme = this._normalizeTheme(themeId) || this.currentThemeId || "default";
    if (!pages[route]) return this._miss(route, theme);
    const state = { route, theme, fragment: String(fragmentId || "").replace(/^#/, "") };
    this.currentThemeId = theme;
    localStorage.setItem("active_theme", theme);
    window.history.pushState(null, "", this._buildHash(state));
    this.onRouteChanged(state);
  }

  /** Hash path → route key; lower case, as AioApp normalises every route key. */
  _path(value) {
    const raw = String(value || "").trim().replace(/^#/, "");
    let decoded = raw;
    try { decoded = decodeURIComponent(raw); } catch (error) { /* keep the raw path */ }
    return decoded.split("/").filter(Boolean).join("/").toLowerCase();
  }

  /** Unknown route: a stale detail link lands on its list, a bare anchor scrolls the default page. */
  _miss(route, theme) {
    const base = route.split("/")[0];
    const target = route.includes("/") && pages[base] ? base : this.defaultRoute;
    return this.redirect(target, theme, route.includes("/") ? "" : route);
  }
}

/** The article builder reads fields the Sheet headers spell differently. */
function detailRecord(row, id) {
  return Object.assign({}, row, {
    slug: row.slug || id,
    thumbnail: row.thumbnail || row.imageUrl || "",
    largeCover: row.largeCover || row.imageUrl || "",
    body: row.body || row.description || "",
  });
}

function detailPages(pages, preset, plan) {
  if (!plan) return;
  const list = pages[plan.route];
  const node = list && list[plan.node];
  if (!node) return;
  const rows = Array.isArray(node.content) ? node.content : (node.content && (node.content.data || node.content.items)) || [];
  if (!Array.isArray(rows) || !rows.length) return;
  const template = (preset.pages || []).find((page) => page.route === plan.page);
  if (!template) return;
  if (plan.open === "actions") {
    const id = String(plan.node || "").split("#")[1];
    const styleId = "bridge-actions-" + id;
    if (id && !document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      // The grid paints its caption over the item, so the action row needs to sit above it.
      style.textContent = "#" + id + " .item .actions { position: relative; z-index: 2; }";
      document.head.appendChild(style);
    }
  }
  if (plan.open === "config") {
    node.config = Object.assign({}, node.config, {
      onOpen: (record) => {
        location.hash = "/" + plan.route + "/" + encodeURIComponent(String((record && record[plan.key]) || ""));
      },
    });
  }
  rows.forEach((row) => {
    const id = String((row && (row[plan.key] || row.id)) || "").trim();
    if (!id) return;
    // The article builder reads fields the Sheet headers spell differently, and the list row is
    // where it reads: the aliases go on the row the emitted app owns, never back to the Sheet.
    if (plan.shape === "data") {
      row.slug = row.slug || id;
      row.thumbnail = row.thumbnail || row.imageUrl || "";
    }
    const content = JSON.parse(JSON.stringify(template.content));
    const target = content[plan.detail];
    if (!target) return;
    if (plan.shape === "record") {
      target.content = Object.assign({}, row);
      target.config = Object.assign({}, target.config, { onBack: () => { location.hash = "/" + plan.route; } });
    } else {
      target.content = { data: [detailRecord(row, id)] };
      target.config = Object.assign({}, target.config, { initialView: "detail", initialSlug: id, recommendation: 0 });
    }
    wireMenu(content);
    pages[plan.route + "/" + id.toLowerCase()] = content;
    if (plan.open === "actions" && !row.actions) {
      const href = "/" + plan.route + "/" + encodeURIComponent(id);
      row.actions = [{
        label: "Detail",
        href,
        // The grid opens its lightbox from the item's own click; this stops the bubble so the
        // route change is the only thing that happens.
        onClick: (event) => { event.preventDefault(); event.stopPropagation(); location.hash = href; },
      }];
    }
  });
  // product-card-grid writes '/' + imageUrl, so a scheme would become '/https://…'. The list
  // rows get the scheme stripped ('//host/…' is already absolute); the detail copy keeps the URL.
  if (plan.open === "config" && Array.isArray(node.content)) {
    node.content = node.content.map((row) => Object.assign({}, row, {
      imageUrl: String((row && row.imageUrl) || "").replace(/^https?:/i, ""),
    }));
  }
}

/**
 * One preload pass before the first paint.
 *
 * The registry skips a component that is already loading, so two routes rendering
 * close together can build the second route before the first preload resolves — a
 * form then arrives with no modules. The preset already names every word a page
 * needs, so load that closed set once, in one call, before any route renders.
 */
const requiredComponents = [...new Set(pageDefinitions.flatMap((definition) => definition.requires))];
await registry.load(requiredComponents);
await homepageReady;
await catalogueReady;
detailPages(pages, PRESET, DETAIL_PLAN);

const app = new AioApp({
  container: document.querySelector("#app"),
  defaultRoute: PRESET.pages[0] ? pageRoute(PRESET.pages[0]) : undefined,
  theme: PRESET.theme,
  source: { pages },
});

pageDefinitions.forEach((definition) => app.registerPage(definition));

app
  .registerModule(registry)
  .registerModule(SiteRouter)
  .registerModule(DOMRenderer)
  .registerModule(httpService)
  .registerModule(AnimationsService);

document.addEventListener("click", (event) => {
  const target = event.target;
  const anchor = target instanceof Element ? target.closest("a[href]") : null;
  if (!anchor) return;
  const href = anchor.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//")) return;
  event.preventDefault();
  location.hash = href;
});

await app.render();
