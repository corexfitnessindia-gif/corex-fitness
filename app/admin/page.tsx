"use client";

import { useEffect, useState } from "react";
import { money, Product, products as seed } from "@/lib/catalog";

type Order = {
  id: string;
  customer: string;
  total: number;
  status: string;
};

type Form = {
  title: string;
  slug: string;
  category: string;
  price: string;
  salePrice: string;
  stock: string;
  tag: string;
  image: string;
  description: string;
  features: string;
  specs: string;
  warranty: string;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
};

const initialOrders: Order[] = [
  { id: "CX-10482", customer: "Arjun Mehta", total: 84999, status: "Processing" },
  { id: "CX-10481", customer: "Riya Shah", total: 24999, status: "Packed" },
  { id: "CX-10480", customer: "NexGen Fitness", total: 231998, status: "Shipped" },
];

const tabs = [
  "Overview",
  "Orders",
  "Products",
  "Categories",
  "Inventory",
  "Customers",
  "Coupons",
  "Reviews",
  "Media",
  "Shipping & Tax",
  "Analytics",
  "Integrations",
  "Settings",
] as const;

type Tab = (typeof tabs)[number];

const blank: Form = {
  title: "",
  slug: "",
  category: "Strength",
  price: "",
  salePrice: "",
  stock: "",
  tag: "New",
  image:
    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=85",
  description: "",
  features: "",
  specs: "",
  warranty: "Lifetime frame",
  published: true,
  seoTitle: "",
  seoDescription: "",
};

const MAX_IMAGE_UPLOAD_BYTES = 900 * 1024;

export default function Admin() {
  if (typeof window !== "undefined" && window.location.hostname !== "localhost") {
    return (
      <main className="grid min-h-screen place-items-center bg-[#080909] px-5 text-white">
        <div className="max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
          <p className="eyebrow">Internal access only</p>
          <h1 className="mt-3 font-display text-4xl">ADMIN IS NOT PUBLICLY AVAILABLE.</h1>
          <p className="mt-5 text-sm leading-6 text-white/65">
            This internal tool is restricted to local CoreX use and is not part of the public launch experience.
          </p>
          <a href="/" className="button-primary mt-8 inline-block">
            Return to storefront
          </a>
        </div>
      </main>
    );
  }

  const [tab, setTab] = useState<Tab>("Overview");
  const [products, setProducts] = useState<Product[]>(seed);
  const [orders, setOrders] = useState(initialOrders);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<Form>(blank);
  const [editing, setEditing] = useState<number | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("corex-admin-products");
    if (saved) setProducts(JSON.parse(saved));

    const savedOrders = localStorage.getItem("corex-admin-orders");
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  useEffect(() => {
    localStorage.setItem("corex-admin-products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("corex-admin-orders", JSON.stringify(orders));
  }, [orders]);

  const toast = (message: string) => {
    setNotice(message);
    setTimeout(() => setNotice(""), 2500);
  };

  const revenue = orders.reduce((sum, order) => sum + (order.status !== "Cancelled" ? order.total : 0), 0);

  const openCreate = () => {
    setForm(blank);
    setEditing(null);
    setOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product.id);
    setForm({
      title: product.name,
      slug: product.slug,
      category: product.category,
      price: String(product.price),
      salePrice: product.oldPrice ? String(product.oldPrice) : "",
      stock: String(product.stock),
      tag: product.tag,
      image: product.image,
      description: product.description,
      features: product.features.join("\n"),
      specs: Object.entries(product.specs)
        .map(([key, value]) => `${key}: ${value}`)
        .join("\n"),
      warranty: product.specs.Warranty || "",
      published: true,
      seoTitle: product.name,
      seoDescription: product.description,
    });
    setOpen(true);
  };

  const saveProduct = () => {
    if (!form.title || !form.price) {
      toast("Title and price are required");
      return;
    }

    const specs = Object.fromEntries(
      form.specs
        .split("\n")
        .filter(Boolean)
        .map((line) => {
          const [key, ...value] = line.split(":");
          return [key.trim(), value.join(":").trim()];
        }),
    );

    if (form.warranty) specs.Warranty = form.warranty;

    const existing = editing ? products.find((product) => product.id === editing) : undefined;
    const data: Product = {
      id: editing || Math.max(0, ...products.map((product) => product.id)) + 1,
      slug: (form.slug || form.title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, ""),
      name: form.title,
      category: form.category,
      price: +form.price,
      oldPrice: form.salePrice ? +form.salePrice : undefined,
      stock: +form.stock || 0,
      tag: form.tag || "New",
      image: form.image,
      description: form.description,
      features: form.features.split("\n").filter(Boolean),
      specs,
      rating: existing?.rating || 0,
      reviews: existing?.reviews || 0,
    };

    setProducts((value) => (editing ? value.map((product) => (product.id === editing ? data : product)) : [...value, data]));
    setOpen(false);
    toast(editing ? "Product updated" : "Product published");
  };

  return (
    <main className="min-h-screen bg-[#080909] text-white">
      <header className="border-b border-white/10 bg-[#111] px-5 py-4">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <div>
            <p className="eyebrow">CoreX commerce suite</p>
            <h1 className="font-display text-3xl">ADMIN CONSOLE</h1>
          </div>
          <div className="flex gap-2">
            <a href="/" className="button-ghost">
              Storefront
            </a>
            <button onClick={openCreate} className="button-primary">
              + New product
            </button>
          </div>
        </div>
      </header>

      {notice && (
        <div className="fixed right-5 top-24 z-50 rounded-xl bg-red px-5 py-3 text-sm font-bold">
          {notice}
        </div>
      )}

      <div className="mx-auto grid max-w-[1440px] gap-7 px-5 py-7 lg:grid-cols-[220px_1fr]">
        <aside className="flex gap-2 overflow-auto lg:flex-col">
          {tabs.map((item) => (
            <button
              onClick={() => setTab(item)}
              key={item}
              className={`whitespace-nowrap rounded-xl px-4 py-3 text-left text-sm font-bold ${
                tab === item ? "bg-red" : "bg-white/5 text-white/60"
              }`}
            >
              {item}
              {item === "Orders" && <span className="float-right">{orders.length}</span>}
            </button>
          ))}
        </aside>

        <section className="min-w-0">
          {tab === "Overview" && <Overview revenue={revenue} orders={orders} products={products} go={setTab} />}
          {tab === "Products" && (
            <Catalog
              products={products}
              edit={openEdit}
              add={openCreate}
              archive={(id) => {
                setProducts((value) => value.filter((product) => product.id !== id));
                toast("Product archived");
              }}
            />
          )}
          {tab === "Inventory" && <Inventory products={products} setProducts={setProducts} toast={toast} />}
          {tab === "Orders" && <Orders orders={orders} setOrders={setOrders} toast={toast} />}
          {tab === "Categories" && <Categories products={products} toast={toast} />}
          {tab === "Customers" && <Customers orders={orders} />}
          {tab === "Coupons" && <Coupons toast={toast} />}
          {tab === "Reviews" && <Reviews toast={toast} />}
          {tab === "Analytics" && <Analytics revenue={revenue} />}
          {["Media", "Shipping & Tax", "Integrations", "Settings"].includes(tab) && (
            <Operations type={tab} toast={toast} />
          )}
        </section>
      </div>

      {open && (
        <ProductEditor
          form={form}
          setForm={setForm}
          close={() => setOpen(false)}
          save={saveProduct}
          editing={!!editing}
          toast={toast}
        />
      )}
    </main>
  );
}

const Title = ({ title, kicker }: { title: string; kicker: string }) => (
  <div>
    <p className="eyebrow">{kicker}</p>
    <h2 className="mt-2 font-display text-4xl">{title}</h2>
  </div>
);

function Overview({
  revenue,
  orders,
  products,
  go,
}: {
  revenue: number;
  orders: Order[];
  products: Product[];
  go: (tab: Tab) => void;
}) {
  const lowStock = products.filter((product) => product.stock < 6);

  return (
    <>
      <Title kicker="Performance dashboard" title="OVERVIEW" />
      <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Revenue", money(revenue)],
          ["Orders", orders.length],
          ["Products", products.length],
          ["Low stock", lowStock.length],
        ].map(([label, value]) => (
          <div className="rounded-2xl bg-white/5 p-5" key={String(label)}>
            <p className="text-[10px] uppercase tracking-wider text-white/45">{label}</p>
            <p className="mt-2 text-3xl font-bold text-red">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-7 grid gap-5 xl:grid-cols-2">
        <div className="rounded-2xl border border-white/10 p-6">
          <div className="flex justify-between">
            <h3 className="font-display text-2xl">ORDERS TO PROCESS</h3>
            <button onClick={() => go("Orders")} className="text-xs text-red">
              Open orders -&gt;
            </button>
          </div>
          {orders.map((order) => (
            <div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-sm" key={order.id}>
              <span>
                <b>{order.id}</b>
                <br />
                <span className="text-white/45">{order.customer}</span>
              </span>
              <span className="text-right text-red">
                {order.status}
                <br />
                <b className="text-white">{money(order.total)}</b>
              </span>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-white/10 p-6">
          <div className="flex justify-between">
            <h3 className="font-display text-2xl">LOW STOCK</h3>
            <button onClick={() => go("Inventory")} className="text-xs text-red">
              Manage -&gt;
            </button>
          </div>
          {lowStock.map((product) => (
            <div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-sm" key={product.id}>
              <span>{product.name}</span>
              <b className="text-red">{product.stock} remaining</b>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Catalog({
  products,
  edit,
  add,
  archive,
}: {
  products: Product[];
  edit: (product: Product) => void;
  add: () => void;
  archive: (id: number) => void;
}) {
  return (
    <>
      <div className="flex items-end justify-between">
        <Title kicker="Advanced catalog management" title="PRODUCTS" />
        <button className="button-primary" onClick={add}>
          + Add product
        </button>
      </div>
      <div className="mt-7 overflow-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-white/5 text-[10px] uppercase tracking-wider text-white/45">
            <tr>
              <th className="p-4">Product</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Status</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr className="border-t border-white/10" key={product.id}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={product.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                    <span>
                      <b>{product.name}</b>
                      <br />
                      <small className="text-white/45">/{product.slug}</small>
                    </span>
                  </div>
                </td>
                <td className="p-4">{product.category}</td>
                <td className="p-4">{money(product.price)}</td>
                <td className="p-4">{product.stock}</td>
                <td className="p-4 text-red">Published</td>
                <td className="p-4">
                  <button onClick={() => edit(product)} className="mr-3 text-xs font-bold text-white">
                    Edit
                  </button>
                  <button onClick={() => archive(product.id)} className="text-xs font-bold text-red">
                    Archive
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Inventory({
  products,
  setProducts,
  toast,
}: {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  toast: (message: string) => void;
}) {
  return (
    <>
      <Title kicker="Warehouse and availability" title="INVENTORY" />
      <div className="mt-7 grid gap-3">
        {products.map((product) => (
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 p-4" key={product.id}>
            <div className="flex-1">
              <b>{product.name}</b>
              <p className="text-xs text-white/45">
                SKU: CX-{product.id.toString().padStart(4, "0")} · {product.category}
              </p>
            </div>
            <span className={product.stock < 6 ? "text-xs text-red" : "text-xs text-white/55"}>
              {product.stock < 6 ? "Reorder needed" : "In stock"}
            </span>
            <input
              type="number"
              value={product.stock}
              onChange={(event) =>
                setProducts((value) =>
                  value.map((item) => (item.id === product.id ? { ...item, stock: +event.target.value } : item)),
                )
              }
              onBlur={() => toast("Inventory saved")}
              className="w-24 rounded-lg border border-white/15 bg-white/5 p-2 text-center"
            />
          </div>
        ))}
      </div>
    </>
  );
}

function Orders({
  orders,
  setOrders,
  toast,
}: {
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  toast: (message: string) => void;
}) {
  return (
    <>
      <Title kicker="Fulfilment workflow" title="ORDERS" />
      <div className="mt-7 overflow-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-white/5 text-[10px] uppercase text-white/45">
            <tr>
              <th className="p-4">Order</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Total</th>
              <th className="p-4">Fulfilment</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr className="border-t border-white/10" key={order.id}>
                <td className="p-4 font-bold">{order.id}</td>
                <td className="p-4">{order.customer}</td>
                <td className="p-4">{money(order.total)}</td>
                <td className="p-4">
                  <select
                    value={order.status}
                    onChange={(event) => {
                      setOrders((value) =>
                        value.map((item) =>
                          item.id === order.id ? { ...item, status: event.target.value } : item,
                        ),
                      );
                      toast("Order updated");
                    }}
                    className="rounded-lg border border-white/15 bg-[#151715] p-2"
                  >
                    <option>Processing</option>
                    <option>Packed</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Categories({ products, toast }: { products: Product[]; toast: (message: string) => void }) {
  const [category, setCategory] = useState("");
  const list = [...new Set(products.map((product) => product.category))];

  return (
    <>
      <Title kicker="Product organization" title="CATEGORIES" />
      <div className="mt-7 grid gap-5 md:grid-cols-[1fr_320px]">
        <div className="grid gap-3">
          {list.map((item) => (
            <div className="rounded-xl bg-white/5 p-5" key={item}>
              <b>{item}</b>
              <span className="float-right text-xs text-white/45">
                {products.filter((product) => product.category === item).length} products
              </span>
            </div>
          ))}
        </div>
        <div className="h-fit rounded-2xl border border-white/10 p-5">
          <b className="font-display text-xl">NEW CATEGORY</b>
          <input
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            placeholder="Category title"
            className="mt-4 w-full rounded-lg border border-white/15 bg-white/5 p-3"
          />
          <button
            onClick={() => {
              if (category) {
                toast(`Category "${category}" created for this session`);
                setCategory("");
              }
            }}
            className="button-primary mt-3 w-full"
          >
            Add category
          </button>
        </div>
      </div>
    </>
  );
}

function Customers({ orders }: { orders: Order[] }) {
  return (
    <>
      <Title kicker="Customer database" title="CUSTOMERS" />
      <div className="mt-7 grid gap-3">
        {orders.map((order) => (
          <div className="rounded-xl bg-white/5 p-5" key={order.id}>
            <b>{order.customer}</b>
            <p className="mt-2 text-sm text-white/55">Latest order {order.id}</p>
            <p className="mt-2 text-xs text-red">Lifetime value: {money(order.total)}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function Coupons({ toast }: { toast: (message: string) => void }) {
  const [code, setCode] = useState("");
  const [percent, setPercent] = useState("10");

  return (
    <>
      <Title kicker="Discount engine" title="COUPONS" />
      <div className="mt-7 max-w-md rounded-2xl bg-white/5 p-6">
        <label>
          Coupon code
          <input
            value={code}
            onChange={(event) => setCode(event.target.value.toUpperCase())}
            className="mt-2 w-full rounded-lg border border-white/15 bg-black/20 p-3"
          />
        </label>
        <label className="mt-4 block">
          Discount percentage
          <input
            value={percent}
            onChange={(event) => setPercent(event.target.value)}
            type="number"
            className="mt-2 w-full rounded-lg border border-white/15 bg-black/20 p-3"
          />
        </label>
        <button onClick={() => code && toast(`${code} (${percent}% off) created`)} className="button-primary mt-4 w-full">
          Create coupon
        </button>
      </div>
    </>
  );
}

function Reviews({ toast }: { toast: (message: string) => void }) {
  const [status, setStatus] = useState("Pending");

  return (
    <>
      <Title kicker="Social proof moderation" title="REVIEWS" />
      <div className="mt-7 rounded-2xl bg-white/5 p-6">
        <div className="flex justify-between">
          <div>
            <b>Sakshi Rao · *****</b>
            <p className="mt-1 text-xs text-white/45">Apex Power Rack</p>
          </div>
          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              toast("Review status updated");
            }}
            className="rounded-lg border border-white/15 bg-[#151715] p-2"
          >
            <option>Pending</option>
            <option>Published</option>
            <option>Hidden</option>
          </select>
        </div>
        <p className="mt-4 text-sm text-white/65">
          "Built like a tank. Professional installation was excellent."
        </p>
      </div>
    </>
  );
}

function Analytics({ revenue }: { revenue: number }) {
  return (
    <>
      <Title kicker="Business intelligence" title="ANALYTICS" />
      <div className="mt-7 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl bg-white/5 p-6">
          <h3 className="font-display text-2xl">SALES TREND</h3>
          <div className="mt-8 flex h-52 items-end gap-3">
            {[42, 61, 55, 76, 65, 94, 78].map((value, index) => (
              <div className="flex flex-1 flex-col items-center" key={index}>
                <div className="w-full rounded-t bg-red" style={{ height: `${value}%` }} />
                <span className="mt-2 text-[10px] text-white/45">D{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-white/5 p-6">
          <h3 className="font-display text-2xl">KEY METRICS</h3>
          {[
            ["Revenue", money(revenue)],
            ["Conversion rate", "3.8%"],
            ["Returning customers", "18%"],
            ["Average session", "4m 21s"],
          ].map(([label, value]) => (
            <div className="mt-5 flex justify-between border-b border-white/10 pb-3 text-sm" key={label}>
              <span className="text-white/55">{label}</span>
              <b>{value}</b>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Operations({ type, toast }: { type: string; toast: (message: string) => void }) {
  const details: Record<string, string> = {
    Media: "Manage product image URLs, offline uploads, alt text, and downloadable documents.",
    "Shipping & Tax":
      "Configure zones, pincode rules, shipping rates, GST rates, COD eligibility, and installation surcharges.",
    Integrations:
      "Connect Razorpay, Shiprocket, Resend, Twilio, Google Analytics, Meta Pixel, CRM and inventory providers through environment variables.",
    Settings:
      "Manage brand details, store contact information, transactional emails, domain, legal policy links and checkout preferences.",
  };

  return (
    <>
      <Title kicker="Advanced operations" title={type.toUpperCase()} />
      <div className="mt-7 rounded-2xl border border-white/10 p-6">
        <p className="max-w-2xl text-sm leading-6 text-white/60">{details[type]}</p>
        <div className="mt-7 grid gap-3 md:grid-cols-2">
          {["Enable module", "Save configuration", "Test connection", "Export data"].map((item) => (
            <button
              key={item}
              onClick={() => toast(`${item} completed locally`)}
              className="rounded-xl bg-white/5 p-4 text-left text-sm font-bold hover:bg-white/10"
            >
              {item} -&gt;
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function ProductEditor({
  form,
  setForm,
  close,
  save,
  editing,
  toast,
}: {
  form: Form;
  setForm: React.Dispatch<React.SetStateAction<Form>>;
  close: () => void;
  save: () => void;
  editing: boolean;
  toast: (message: string) => void;
}) {
  const [uploading, setUploading] = useState(false);

  const field = (key: keyof Form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const onImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast("Please choose an image file");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_UPLOAD_BYTES) {
      toast("Image is too large for offline storage. Keep it under 900 KB.");
      event.target.value = "";
      return;
    }

    setUploading(true);

    try {
      const dataUrl = await readFileAsDataUrl(file);
      field("image", dataUrl);
      toast("Offline image attached");
    } catch {
      toast("Image upload failed");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const clearUploadedImage = () => {
    field("image", "");
    toast("Image removed");
  };

  const isOfflineImage = form.image.startsWith("data:image/");

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 p-3 md:p-8">
      <div className="mx-auto max-w-5xl rounded-2xl bg-[#151715] p-5 md:p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="eyebrow">Catalog editor</p>
            <h2 className="font-display text-3xl">{editing ? "EDIT PRODUCT" : "NEW PRODUCT"}</h2>
          </div>
          <button onClick={close} className="text-2xl">
            x
          </button>
        </div>

        <div className="mt-7 grid gap-7 lg:grid-cols-[1.2fr_.8fr]">
          <div className="grid gap-4">
            <Section title="Core information">
              <Input
                label="Product title *"
                value={form.title}
                onChange={(value) => {
                  field("title", value);
                  if (!form.slug) field("slug", value.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
                }}
              />
              <Input label="URL slug" value={form.slug} onChange={(value) => field("slug", value)} />
              <label className="text-xs text-white/55">
                Category
                <select
                  value={form.category}
                  onChange={(event) => field("category", event.target.value)}
                  className="mt-1 w-full rounded-lg border border-white/15 bg-black/20 p-3 text-sm"
                >
                  <option>Strength</option>
                  <option>Cardio</option>
                  <option>Functional</option>
                  <option>Free weights</option>
                  <option>Accessories</option>
                  <option>Commercial</option>
                </select>
              </label>
              <Input label="Badge / tag" value={form.tag} onChange={(value) => field("tag", value)} />
              <label className="text-xs text-white/55">
                Detailed description
                <textarea
                  value={form.description}
                  onChange={(event) => field("description", event.target.value)}
                  className="mt-1 min-h-28 w-full rounded-lg border border-white/15 bg-black/20 p-3 text-sm"
                />
              </label>
            </Section>

            <Section title="Features & specifications">
              <label className="text-xs text-white/55">
                Features (one per line)
                <textarea
                  value={form.features}
                  onChange={(event) => field("features", event.target.value)}
                  className="mt-1 min-h-28 w-full rounded-lg border border-white/15 bg-black/20 p-3 text-sm"
                  placeholder={"Laser-cut uprights\nMulti-grip pull-up bar"}
                />
              </label>
              <label className="text-xs text-white/55">
                Specifications (one per line: Label: Value)
                <textarea
                  value={form.specs}
                  onChange={(event) => field("specs", event.target.value)}
                  className="mt-1 min-h-28 w-full rounded-lg border border-white/15 bg-black/20 p-3 text-sm"
                  placeholder={"Frame: 11-gauge steel\nCapacity: 680 kg"}
                />
              </label>
              <Input label="Warranty" value={form.warranty} onChange={(value) => field("warranty", value)} />
            </Section>

            <Section title="Search engine details">
              <Input label="SEO title" value={form.seoTitle} onChange={(value) => field("seoTitle", value)} />
              <label className="text-xs text-white/55">
                SEO description
                <textarea
                  value={form.seoDescription}
                  onChange={(event) => field("seoDescription", event.target.value)}
                  className="mt-1 min-h-20 w-full rounded-lg border border-white/15 bg-black/20 p-3 text-sm"
                />
              </label>
            </Section>
          </div>

          <div className="grid content-start gap-4">
            <Section title="Pricing & availability">
              <Input label="Regular price *" value={form.price} type="number" onChange={(value) => field("price", value)} />
              <Input
                label="Compare-at / sale price"
                value={form.salePrice}
                type="number"
                onChange={(value) => field("salePrice", value)}
              />
              <Input
                label="Quantity in stock"
                value={form.stock}
                type="number"
                onChange={(value) => field("stock", value)}
              />
              <label className="mt-2 flex items-center gap-2 text-sm">
                <input
                  checked={form.published}
                  onChange={(event) => setForm((current) => ({ ...current, published: event.target.checked }))}
                  type="checkbox"
                  className="accent-[#e30613]"
                />
                Publish product immediately
              </label>
            </Section>

            <Section title="Media">
              <Input label="Primary image URL" value={form.image} onChange={(value) => field("image", value)} />

              <label className="text-xs text-white/55">
                Offline image upload
                <input
                  type="file"
                  accept="image/*"
                  onChange={onImageUpload}
                  className="mt-1 block w-full rounded-lg border border-dashed border-white/15 bg-black/20 p-3 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-red file:px-3 file:py-2 file:text-white"
                />
              </label>

              <p className="text-xs text-white/45">
                Images uploaded here are stored locally in this browser for offline use. Keep files under 900 KB.
              </p>

              {uploading && <p className="text-xs text-red">Processing image...</p>}

              {form.image && (
                <div className="space-y-3">
                  <img src={form.image} alt="Preview" className="mt-2 aspect-square w-full rounded-xl object-cover" />
                  <div className="flex gap-2 text-xs">
                    {isOfflineImage && (
                      <span className="rounded-full bg-white/10 px-3 py-2 text-white/70">Stored offline</span>
                    )}
                    <button onClick={clearUploadedImage} type="button" className="rounded-full bg-white/10 px-3 py-2 text-white/80">
                      Remove image
                    </button>
                  </div>
                </div>
              )}
            </Section>

            <button onClick={save} className="button-primary w-full">
              {editing ? "Save product changes" : "Publish new product"} -&gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-white/10 p-4">
      <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-red">{title}</h3>
      <div className="grid gap-3">{children}</div>
    </section>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="text-xs text-white/55">
      {label}
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-lg border border-white/15 bg-black/20 p-3 text-sm text-white"
      />
    </label>
  );
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
