import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import RepeaterItem from './RepeaterItem.tsx'


// Component

        function Repeater() {
            return (
                <div id={"comp-lsrexbu3"} className={"comp-lsrexbu3 wixui-repeater"}>
                    <div role={"list"} className={"Exmq9"}>
                        <RepeaterEntry dataId="0" />
                        <RepeaterEntry dataId="1" />
                        <RepeaterEntry dataId="2" />
                        <RepeaterEntry dataId="3" />
                    </div>
                </div>
            )
        }
    

// Subcomponents

        function RepeaterEntry({ dataId }: { dataId: string }) {
            return (
                <div className={"TmK0x"}>
                    <RepeaterItem dataId={dataId} />
                </div>
            )
        }
    

export default Repeater
