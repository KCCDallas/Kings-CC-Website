import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import SocialLink from './SocialLink.tsx'


// Component

        function SocialBar() {
            return (
                <ul className={"tN_ggS"}>
                    <SocialItem id="dataItem-mr11sjjj-comp-mr11sjj0" imgId="8" />
                    <SocialItem id="dataItem-mr11sjje1-comp-mr11sjj0" imgId="9" />
                    <SocialItem id="dataItem-mr11sjjk2-comp-mr11sjj0" imgId="10" />
                </ul>
            )
        }
    

// Subcomponents

        function SocialItem({
            id,
            imgId
        }: {
            id: string;
            imgId: string;
        }) {
            return (
                <li id={id} className={"re13Ik"}>
                    <SocialLink imgId={imgId} />
                </li>
            )
        }
    

export default SocialBar
