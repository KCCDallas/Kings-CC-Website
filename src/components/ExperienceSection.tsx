import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import ExperienceHero from './ExperienceHero.tsx'
import VerticalLine from './VerticalLine.tsx'
import JoinHeading from './JoinHeading.tsx'
import ServiceTime from './ServiceTime.tsx'
import InlineContentWedge from './InlineContentWedge.tsx'
import BackgroundVideo from './BackgroundVideo.tsx'


// Component
function ExperienceSection() {
    return <section id={"comp-lsrdna9b"} className={"comp-lsrdna9b CeUMmm wixui-column-strip"}>
    	<div id={"bgLayers_comp-lsrdna9b"} data-motion-part={"BG_LAYER comp-lsrdna9b"} className={"ktMZav"}>
    		<div className={"V9k0ll etGVsi"}>
    
    		</div>
    		<div id={"bgMedia_comp-lsrdna9b"} data-motion-part={"BG_MEDIA comp-lsrdna9b"} className={"etSQ9j"}>
    
    		</div>
    	</div>
    	<div className={"Ak0vpt"}>
    		<div id={"comp-lsrdna9c"} className={"comp-lsrdna9c FDI5TK wixui-column-strip__column"}>
    			<div id={"bgLayers_comp-lsrdna9c"} data-motion-part={"BG_LAYER comp-lsrdna9c"} className={"QG9w8P"}>
    				<div className={"LNYVZi ayCf9D"}>
    
    				</div>
    				<div id={"bgMedia_comp-lsrdna9c"} data-motion-part={"BG_MEDIA comp-lsrdna9c"} className={"ROWgFb"}>
    					<BackgroundVideo />
    				</div>
    			</div>
    			<div data-mesh-id={"comp-lsrdna9cinlineContent"}>
    				<div data-mesh-id={"comp-lsrdna9cinlineContent-gridContainer"}>
    					<ExperienceHero />
    					<VerticalLine />
    					<JoinHeading />
    					
                <ServiceTime dataId="1" />
            
    					
                <ServiceTime dataId="2" />
            
    					<InlineContentWedge />
    				</div>
    			</div>
    		</div>
    	</div>
    </section>
}


export default ExperienceSection
