import React from 'react'
import type { JSX } from 'react/jsx-runtime'



    
// Component

        function NavTrigger({
            label,
            labelId,
            role
        }: {
            label: string;
            labelId: string;
            role?: string;
        }) {
            return (
                <div
                    className={"qMvpu5"}
                    tabIndex={"0"}
                    {...(role !== undefined ? { role } : {})}
                >
                    <div className={"EWeavx"}>
                        <div>
                            <p
                                className={"wGxoBM"}
                                id={labelId}
                                style={{lineHeight:"50px"}}
                            >
                                {label}
                            </p>
                        </div>
                    </div>
                </div>
            )
        }
    

export default NavTrigger
