import React from 'react'
import type { JSX } from 'react/jsx-runtime'



        type ServiceTimeData = {
            componentId: string;
            content: React.ReactNode;
        };
    
// Component

        function ServiceTime({ dataId }: { dataId: string }) {
            const data: ServiceTimeData = getServiceTimeData(dataId);
            return (
                <div id={data.componentId} className={`N8MGzv _v6ohL AWXfZq PO9MfV ${data.componentId} wixui-rich-text`}>
                    <h5 className={"font_5 wixui-rich-text__text"} style={{fontSize:"28px"}}>
                        <span className={"color_36 wixui-rich-text__text"}>
                            {data.content}
                        </span>
                    </h5>
                </div>
            );
        }
    


        function getServiceTimeData(id: string): ServiceTimeData {
            const stringId = String(id);
            if (stringId === "2") {
                return {
                    componentId: "comp-lzx9c317",
                    content: (
                        <>
                            Wednesday: 7pm
                            <br className={"wixui-rich-text__text"}>

                            </br>
                            {`
    (in-person)`}
                        </>
                    )
                };
            }
            return {
                componentId: "comp-lzx9av90",
                content: <>Sunday: 10am&amp;6pm</>
            };
        }
    

export default ServiceTime
