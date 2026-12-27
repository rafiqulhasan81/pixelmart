
// "use client";

// import { Suspense, useEffect, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import Link from "next/link";
// import { toast } from "sonner";
// import { authFetch } from "@/lib/api";

// type Product = {
//   _id: string;
//   title: string;
//   description: string;
//   price: number;
//   category: string;
//   imageUrl?: string;
//   sellerName: string;
// };

// function CheckoutContent() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const productId = searchParams.get("productId");

//   const [product, setProduct] = useState<Product | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   const apiUrl =
//     process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

//   useEffect(() => {
//     const fetchProduct = async () => {
//       if (!productId) {
//         setError("Product ID is missing.");
//         toast.error("Product ID is missing.");
//         setLoading(false);
//         return;
//       }

//       try {
//         const response = await fetch(
//           `${apiUrl.replace(/\/$/, "")}/api/public/product-details/${productId}`,
//           { cache: "no-store" }
//         );

//         const data = await response.json();

//         if (!response.ok || !data.success) {
//           throw new Error(data.message || "Product not found.");
//         }

//         setProduct(data.product);
//       } catch (err) {
//         const message =
//           err instanceof Error ? err.message : "Unable to load product.";
//         setError(message);
//         toast.error(message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProduct();
//   }, [productId, apiUrl]);

//   const handleConfirmOrder = async () => {
//     if (!productId) {
//       toast.error("Product ID is missing.");
//       return;
//     }

//     setSubmitting(true);

//     try {
//       const response = await authFetch(
//         `${apiUrl.replace(/\/$/, "")}/api/orders`,
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           credentials: "include",
//           body: JSON.stringify({ productId }),
//         }
//       );

//       const data = await response.json();

//       if (response.status === 401) {
//         toast.error("Please log in to place an order.");
//         router.push("/login");
//         return;
//       }

//       if (response.status === 403) {
//         throw new Error(data.message || "Only Buyers can place orders.");
//       }

//       if (!response.ok || !data.success) {
//         throw new Error(data.message || "Unable to create order.");
//       }

//       toast.success("Order created successfully. Awaiting payment.");
//       router.push(`/checkout/payment?orderId=${data.order._id}`);
//     } catch (err) {
//       toast.error(
//         err instanceof Error ? err.message : "Something went wrong."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="py-24 text-center text-foreground">
//         Loading checkout...
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="mx-auto max-w-xl px-6 py-24 text-center">
//         <h1 className="text-2xl font-bold text-foreground">
//           Unable to Load Checkout
//         </h1>
//         <p className="mt-3 text-slate-500">{error}</p>
//         <Link
//           href="/explore"
//           className="mt-6 inline-block rounded-lg bg-primary px-5 py-3 text-white"
//         >
//           Back to Explore
//         </Link>
//       </div>
//     );
//   }

//   const commission = Number((product.price * 0.1).toFixed(2));
//   const sellerEarning = Number((product.price - commission).toFixed(2));

//   return (
//     <main className="min-h-screen bg-background px-6 py-12">
//       <div className="mx-auto max-w-4xl">
//         <h1 className="text-3xl font-bold text-foreground">
//           Checkout
//         </h1>
//         <p className="mt-2 text-slate-500">
//           Review your order before proceeding.
//         </p>

//         <div className="mt-10 grid gap-8 lg:grid-cols-5">
//           <section className="rounded-2xl border border-border bg-card p-6 lg:col-span-3">
//             <h2 className="text-xl font-bold text-foreground">
//               Order Summary
//             </h2>

//             <div className="mt-6 flex gap-5">
//               <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-violet-50">
//                 {product.imageUrl ? (
//                   <img
//                     src={product.imageUrl}
//                     alt={product.title}
//                     className="h-full w-full object-cover"
//                   />
//                 ) : (
//                   <span className="text-4xl">📦</span>
//                 )}
//               </div>

//               <div>
//                 <h3 className="font-bold text-foreground">
//                   {product.title}
//                 </h3>
//                 <p className="mt-2 text-sm text-slate-500">
//                   {product.category}
//                 </p>
//                 <p className="mt-2 text-sm text-slate-500">
//                   Seller: {product.sellerName}
//                 </p>
//                 <p className="mt-3 text-lg font-bold text-primary">
//                   ${product.price.toFixed(2)}
//                 </p>
//               </div>
//             </div>

//             <div className="mt-8 border-t border-border pt-5">
//               <div className="flex justify-between text-sm text-slate-500">
//                 <span>Product Price</span>
//                 <span>${product.price.toFixed(2)}</span>
//               </div>

//               <div className="mt-4 flex justify-between font-bold text-foreground">
//                 <span>Total</span>
//                 <span>${product.price.toFixed(2)}</span>
//               </div>
//             </div>
//           </section>

//           <section className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
//             <h2 className="text-xl font-bold text-foreground">
//               Payment Summary
//             </h2>

//             <p className="mt-4 text-sm leading-6 text-slate-500">
//               PixelMart uses a 10% platform commission. The remaining
//               90% is allocated to the seller after successful payment.
//             </p>

//             <div className="mt-6 space-y-4 border-t border-border pt-5 text-sm">
//               <div className="flex justify-between">
//                 <span className="text-slate-500">Seller Share (90%)</span>
//                 <span className="font-semibold text-foreground">
//                   ${sellerEarning.toFixed(2)}
//                 </span>
//               </div>

//               <div className="flex justify-between">
//                 <span className="text-slate-500">Platform Fee (10%)</span>
//                 <span className="font-semibold text-foreground">
//                   ${commission.toFixed(2)}
//                 </span>
//               </div>

//               <div className="flex justify-between border-t border-border pt-4 font-bold">
//                 <span className="text-foreground">Total Payable</span>
//                 <span className="text-primary">
//                   ${product.price.toFixed(2)}
//                 </span>
//               </div>
//             </div>

//             <button
//               onClick={handleConfirmOrder}
//               disabled={submitting}
//               className="mt-7 w-full rounded-xl bg-primary px-5 py-4 font-semibold text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {submitting ? "Creating Order..." : "Confirm Order"}
//             </button>

//             <p className="mt-4 text-center text-xs text-slate-500">
//               Payment will be processed securely in the next step.
//             </p>
//           </section>
//         </div>
//       </div>
//     </main>
//   );
// }

// export default function CheckoutPage() {
//   return (
//     <Suspense
//       fallback={
//         <div className="py-24 text-center text-foreground">
//           Loading checkout...
//         </div>
//       }
//     >
//       <CheckoutContent />
//     </Suspense>
//   );
// }



"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { API_URL, authFetch } from "@/lib/api";

type Product = {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  imageUrl?: string;
  sellerName: string;
};

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams.get("productId");

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      if (!productId) {
        setError("Product ID is missing.");
        toast.error("Product ID is missing.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `${API_URL}/api/public/product-details/${productId}`,
          { cache: "no-store" }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Product not found.");
        }

        setProduct(data.product);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Unable to load product.";

        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleConfirmOrder = async () => {
    if (!productId) {
      toast.error("Product ID is missing.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await authFetch(
        `${API_URL}/api/orders`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ productId }),
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        toast.error("Please log in to place an order.");
        router.push("/login");
        return;
      }

      if (response.status === 403) {
        throw new Error(data.message || "Only Buyers can place orders.");
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to create order.");
      }

      toast.success("Order created successfully. Awaiting payment.");
      router.push(`/checkout/payment?orderId=${data.order._id}`);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center text-foreground">
        Loading checkout...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="text-2xl font-bold text-foreground">
          Unable to Load Checkout
        </h1>
        <p className="mt-3 text-slate-500">{error}</p>
        <Link
          href="/explore"
          className="mt-6 inline-block rounded-lg bg-primary px-5 py-3 text-white"
        >
          Back to Explore
        </Link>
      </div>
    );
  }

  const commission = Number((product.price * 0.1).toFixed(2));
  const sellerEarning = Number((product.price - commission).toFixed(2));

  return (
    <main className="min-h-screen bg-background px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold text-foreground">
          Checkout
        </h1>
        <p className="mt-2 text-slate-500">
          Review your order before proceeding.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <section className="rounded-2xl border border-border bg-card p-6 lg:col-span-3">
            <h2 className="text-xl font-bold text-foreground">
              Order Summary
            </h2>

            <div className="mt-6 flex gap-5">
              <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-violet-50">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-4xl">📦</span>
                )}
              </div>

              <div>
                <h3 className="font-bold text-foreground">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  {product.category}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Seller: {product.sellerName}
                </p>
                <p className="mt-3 text-lg font-bold text-primary">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-5">
              <div className="flex justify-between text-sm text-slate-500">
                <span>Product Price</span>
                <span>${product.price.toFixed(2)}</span>
              </div>

              <div className="mt-4 flex justify-between font-bold text-foreground">
                <span>Total</span>
                <span>${product.price.toFixed(2)}</span>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
            <h2 className="text-xl font-bold text-foreground">
              Payment Summary
            </h2>

            <p className="mt-4 text-sm leading-6 text-slate-500">
              PixelMart uses a 10% platform commission. The remaining
              90% is allocated to the seller after successful payment.
            </p>

            <div className="mt-6 space-y-4 border-t border-border pt-5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Seller Share (90%)</span>
                <span className="font-semibold text-foreground">
                  ${sellerEarning.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500">Platform Fee (10%)</span>
                <span className="font-semibold text-foreground">
                  ${commission.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between border-t border-border pt-4 font-bold">
                <span className="text-foreground">Total Payable</span>
                <span className="text-primary">
                  ${product.price.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              onClick={handleConfirmOrder}
              disabled={submitting}
              className="mt-7 w-full rounded-xl bg-primary px-5 py-4 font-semibold text-white transition hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Creating Order..." : "Confirm Order"}
            </button>

            <p className="mt-4 text-center text-xs text-slate-500">
              Payment will be processed securely in the next step.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center text-foreground">
          Loading checkout...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
