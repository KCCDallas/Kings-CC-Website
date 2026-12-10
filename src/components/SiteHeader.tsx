import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import WixImage from './WixImage.tsx'
import EmptyContainer from './EmptyContainer.tsx'
import NavigationMenu from './NavigationMenu.tsx'


// Component
function SiteHeader() {
    return <header id={"SITE_HEADER"} className={"CgaiEw SITE_HEADER wixui-header"} tabIndex={"-1"}>
    	<div className={"oqQ_tc"}>
    
    	</div>
    	<div className={"Fp6Vv9"}>
    		<div className={"VMOCps"}>
    			<div className={"Ij4Qxw jDRRnl"}>
    
    			</div>
    			<div className={"Ij4Qxw fMOhBl"}>
    
    			</div>
    			<div className={"Ij4Qxw GfJcU_"}>
    
    			</div>
    			<div className={"PrUGs_"}>
    
    			</div>
    		</div>
    		<div className={"ncwa_1"}>
    			<div data-mesh-id={"SITE_HEADERinlineContent"}>
    				<div data-mesh-id={"SITE_HEADERinlineContent-gridContainer"}>
    					<WixImage />
    					<wix-dropdown-menu id={"comp-lsrj5qaw"} className={"MV6Z4B H5oXMS comp-lsrj5qaw wixui-dropdown-menu hidden-during-prewarmup"} tabIndex={"-1"} dir={"ltr"} style={{visibility:"inherit", overflowX:"visible"}}>
    						<nav className={"nzOiVF"} id={"comp-lsrj5qawnavContainer"}>
    							
            <NavigationMenu />
        
    							<div className={"dva_z0 sf-hidden"} id={"comp-lsrj5qawdropWrapper"}>
    
    							</div>
    							<div style={{display:"none"}} id={"comp-lsrj5qawnavContainer-hiddenA11ySubMenuIndication"}>
    								Use tab to navigate through the menu items.
    							</div>
    						</nav>
    					</wix-dropdown-menu>
    					<EmptyContainer />
    				</div>
    			</div>
    		</div>
    	</div>
    </header>
}


export default SiteHeader
