import React, { Children, HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

export default function (props: {
    title: string;
    description: string;
    children?: React.ReactNode;
    className?: string; // Optional prop to add additional classes to the component.
}) {
    const { title, description, children, className } = props;
    return (
        <div
            className={twMerge(
                "bg-neutral-900 border border-white/10 p-6 rounded-3xl",
                className
            )}
        >
            <div className="aspect-video ">{children}</div>
            <div>
                <h3 className="text-3x font-medium mt-6 ">{title}</h3>
                <p className="text-white/50 mt-2">{description}</p>
            </div>
        </div>
    );
}
