import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import ColumnStrip from './ColumnStrip.tsx'
import FindUsHeading from './FindUsHeading.tsx'
import ContactAddress from './ContactAddress.tsx'
import SocialBar from './SocialBar.tsx'


// Component
function SiteFooter() {
    return <footer id={"SITE_FOOTER"} className={"HQtdHX SITE_FOOTER wixui-footer"} tabIndex={"-1"}>
    	<div className={"CNHfeA"}>
    
    	</div>
    	<div className={"ZgDNL8"}>
    		<div className={"_c_gnD"}>
    
    		</div>
    		<div className={"G6vvJF"}>
    			<div data-mesh-id={"SITE_FOOTERinlineContent"}>
    				<div data-mesh-id={"SITE_FOOTERinlineContent-gridContainer"}>
    					<ColumnStrip />
    					<FindUsHeading />
    					<ContactAddress />
    					<div id={"comp-mr11sjj0"} className={"comp-mr11sjj0 w4DepW"}>
    						
            <SocialBar />
        
    					</div>
    				</div>
    			</div>
    		</div>
    	</div>
    </footer>
}


export default SiteFooter
