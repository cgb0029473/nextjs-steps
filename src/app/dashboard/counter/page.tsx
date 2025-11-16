import { CartCounter } from "@/app/portfolio-cart";
export const metadata = {
  title: "Portfolio Cart",
  description: "A simple counter page",
};

export default function CounterPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-full">
      <span className="text-4xl mb-4">Contador</span>
      <CartCounter />
    </div>
  );
}
