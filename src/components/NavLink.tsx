import React from 'react'
import type { JSX } from 'react/jsx-runtime'



    
// Component

        function NavLink({
            label,
            labelId
        }: {
            label: string;
            labelId: string;
        }) {
            return (
                <a target={"_self"} className={"qMvpu5"}>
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
                </a>
            )
        }
    

export default NavLink
