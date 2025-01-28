import FeaturesCard from "@/components/FeaturesCard";
import Tags from "@/components/Tags";
import avatar1 from "@/assets/images/avatar-ashwin-santiago.jpg";
import avatar2 from "@/assets/images/avatar-florence-shaw.jpg";
import avatar3 from "@/assets/images/avatar-lula-meyers.jpg";

import Image from "next/image";
import Avatar from "@/components/Avatar";
import { span } from "framer-motion/client";
import Key from "@/components/Key";

const features = [
    "Asset Library",
    "Code Preview",
    "Flow Mode",
    "Smart Sync",
    "Auto Layout",
    "Fast Search",
    "Smart Guides",
];

export default function Features() {
    return (
        <section className="py-24">
            <div className="container">
                <div className="flex justify-center">
                    <Tags>Features</Tags>
                </div>
                <h2 className="text-6xl font-medium text-center mt-6 max-w-2xl mx-auto">
                    Where power meets{" "}
                    <span className="text-lime-400">Simplicity </span>
                </h2>
                <div className="mt-12  grid  md:grid-cols-4  lg:grid-cols-3 gap-8">
                    <FeaturesCard
                        title="Real-time Collaboration"
                        description="Work together seamlessly with conflict-free team
                                in editing"
                        className="col-span-2 lg:col-span-1"
                    >
                        <div className="aspect-video flex items-center justify-center">
                            <Avatar className="z-40">
                                <Image
                                    src={avatar1}
                                    alt="avatar1"
                                    className="rounded-full"
                                />
                            </Avatar>
                            <Avatar className="-ml-6 border-indigo-500 z-30">
                                <Image
                                    src={avatar2}
                                    alt="avatar2"
                                    className="rounded-full"
                                />
                            </Avatar>
                            <Avatar className="-ml-6 border-amber-500 z-20">
                                <Image
                                    src={avatar3}
                                    alt="avatar3"
                                    className="rounded-full"
                                />
                            </Avatar>
                            <Avatar className="-ml-6 border-transparent">
                                <div className="size-full bg-neutral-700 inline-flex items-center justify-center gap-1 rounded-full border-4 border-cyan-500">
                                    {Array.from({ length: 3 }).map((_, i) => (
                                        <span
                                            key={i}
                                            className="size-1.5 rounded-full bg-white inline-flex"
                                        ></span>
                                    ))}
                                </div>
                            </Avatar>
                        </div>
                    </FeaturesCard>
                    <FeaturesCard
                        title="Interactive Prototyping"
                        description="Engage your clients with prototypes that run to
                                user action."
                        className="col-span-2 lg:col-span-1"
                    >
                        <div className="aspect-video">
                            <p className="text-4xl font-extrabold text-white/20 text-center">
                                We have acheived{" "}
                                <span className="bg-gradient-to-r from-purple-400  to-pink-400 bg-clip-text bg-text-transparent mr-2">
                                    incredible
                                </span>
                                growth this year
                            </p>
                        </div>
                    </FeaturesCard>
                    <FeaturesCard
                        title="KeyBoard Quick Action"
                        description="Powerful commands to help you create design more
                                quickly"
                        className=" col-span-2 md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-auto"
                    >
                        <div className="aspect-video flex items-center justify-center gap-4">
                            <Key className="w-28">Shift</Key>
                            <Key>alt</Key>
                            <Key>C</Key>
                        </div>
                    </FeaturesCard>
                </div>

                <div className="mt-8 ">
                    {features.map((feature) => (
                        <div
                            key={feature}
                            className="bg-neutral-900 border border-white/10 inline-flex px-3 py-1.5 md:py-2 rounded-2xl gap-3 items-center mr-2 mb-2"
                        >
                            <span className="bg-lime-400 text-neutral-950 size-5 rounded-full inline-flex items-center justify-center text-xl ">
                                &#10038;
                            </span>
                            <span className="font-medium md:text-lg">
                                {feature}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
