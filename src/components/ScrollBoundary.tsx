import React from 'react'
import type { JSX } from 'react/jsx-runtime'



    
// Component

        function ScrollBoundary({
            position
        }: {
            position: "top" | "bottom";
        }) {
            const target = position === "top" ? "SCROLL_TO_TOP" : "SCROLL_TO_BOTTOM";
            return (
                <div
                    id={target}
                    className={`qe3oTb ignore-focus ${target}`}
                    role={"region"}
                    tabIndex={"-1"}
                >
                    <span className={"TvbeET sf-hidden"}>
                        {position} of page
                    </span>
                </div>
            )
        }
    

export default ScrollBoundary
