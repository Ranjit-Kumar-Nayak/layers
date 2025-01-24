import Button from "@/components/Button";
import designExampleImage from "@/assets/images/design-example-1.png";
import designExampleImage2 from "@/assets/images/design-example-2.png";
import Image from "next/image";
import Pointer from "@/components/Pointer";
export default function Hero() {
    return (
        <section className="py-24 overflow-x-clip">
            <div className="container relative">
                <div className="absolute -left-32 top-16 hidden lg:block">
                    <Image src={designExampleImage} alt="design example 1" />
                </div>
                <div className="absolute -right-64 -top-16 hidden lg:block">
                    <Image src={designExampleImage2} alt="design exaple 2" />
                </div>
                <div className="absolute left-56 top-96 hidden lg:block">
                    <Pointer name="Andrea" color="red" />
                </div>
                <div className="absolute right-80 -top-4 hidden lg:block">
                    <Pointer name="Bryan" color="blue" />
                </div>
                <div className="flex justify-center">
                    <div className="inline-flex py-1 px-3 bg-gradient-to-r from-purple-400 to bg-pink-400 rounded-full text-neutral-950 font-semibold">
                        $7.5M seed round raised
                    </div>
                </div>
                <h1 className="text-6xl md:text-7xl font-medium text-center mt-6  p-2 ">
                    Impactful design,created effortlessly{" "}
                </h1>
                <p className="text-center text-xl text-white/50 mt-8 max-w-2xl mx-auto">
                    Design should not slowdown layers combines powerful features
                    with an intuative interface thats keeps you in your creative
                    flow.
                </p>
                <form className="flex border border-white/15 rounded-full p-2 mt-8 max-w-lg mx-auto w-full">
                    <input
                        className="bg-transparent outline-none px-4 flex-1"
                        type="email"
                        placeholder="Enter Your Email"
                    />
                    <Button
                        variant="primary"
                        size="sm"
                        type="submit"
                        className="pr-4"
                    >
                        Sign Up
                    </Button>
                </form>
            </div>
        </section>
    );
}
