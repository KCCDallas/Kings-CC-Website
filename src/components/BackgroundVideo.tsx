import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Img from './Img.tsx'
import ImageLink from './ImageLink.tsx'


// Component
function BackgroundVideo() {
    return <wix-video id={"videoContainer_comp-lsrdna9c"} data-motion-part={"BG_IMG comp-lsrdna9c"} className={"aDzdcC bgVideo xSZeaB"}>
    	<video id={"comp-lsrdna9c_video"} className={"X9nqm0"} crossOrigin={"anonymous"} playsInline={""} preload={"auto"} muted={""} loop={""} autoPlay={""} style={{height:"100%", width:"100%", objectFit:"cover", objectPosition:"center center"}} poster={"data-asset-dd46c0bc-ede1-499a-88c8-b6629629355c.png"}>
    
    	</video>
    	
                <ImageLink target="_blank" imageId="1" variant="overlay" />
            
    	<wow-image id={"comp-lsrdna9c_img"} className={"Qh0lWW rv3vOe dnHU4q bgVideoposter xSZeaB"} data-motion-part={"BG_IMG comp-lsrdna9c"}>
    		<Img id="2" />
    	</wow-image>
    </wix-video>
}


export default BackgroundVideo
