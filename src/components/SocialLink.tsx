import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Img from './Img.tsx'


    
// Component

        function SocialLink({ imgId }: { imgId: string }) {
            return (
                <a target={"_blank"} rel={"noreferrer noopener"} className={"twXk19"}>
                    <Img id={imgId} />
                </a>
            )
        }
    

export default SocialLink
