import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import Img from './Img.tsx'
import Repeater from './Repeater.tsx'


        type RepeaterItemData = {
            itemSuffix: string;
            imageId: string;
            maxWidth: string;
        };
    
// Component

        function RepeaterItem({ dataId }: { dataId: string }) {
            const { itemSuffix, imageId, maxWidth }: RepeaterItemData = getRepeaterItemData(dataId);

            return (
                <div role={"listitem"} className={"_FiCX"}>
                    <div
                        id={`comp-lsrexbuw5__${itemSuffix}`}
                        className={`comp-lsrexbuw5 comp-lsrexbuw5__${itemSuffix} FDI5TK wixui-repeater__item`}
                    >
                        <div
                            id={`bgLayers_comp-lsrexbuw5__${itemSuffix}`}
                            data-motion-part={`BG_LAYER comp-lsrexbuw5__${itemSuffix}`}
                            className={"QG9w8P"}
                        >
                            <div className={"LNYVZi ayCf9D"}>

                            </div>
                            <div
                                id={`bgMedia_comp-lsrexbuw5__${itemSuffix}`}
                                data-motion-part={`BG_MEDIA comp-lsrexbuw5__${itemSuffix}`}
                                className={"ROWgFb"}
                            >
                                <wow-image
                                    id={`img_comp-lsrexbuw5__${itemSuffix}`}
                                    className={"Qh0lWW ayCf9D fO4mKs NgeJ4N bgImage"}
                                    data-motion-part={`BG_IMG comp-lsrexbuw5__${itemSuffix}`}
                                    style={{ "--wix-img-max-width": maxWidth }}
                                >
                                    <Img id={imageId} />
                                </wow-image>
                            </div>
                        </div>
                        <div data-mesh-id={`comp-lsrexbuw5__${itemSuffix}inlineContent`}>
                            <div data-mesh-id={`comp-lsrexbuw5__${itemSuffix}inlineContent-gridContainer`}>

                            </div>
                        </div>
                    </div>
                </div>
            );
        }
    


        function getRepeaterItemData(id: string): RepeaterItemData {
            const stringId = String(id);

            const data: Record<string, RepeaterItemData> = {
                "0": {
                    itemSuffix: "item1",
                    imageId: "3",
                    maxWidth: "max(2560px,100%)"
                },
                "1": {
                    itemSuffix: "item2",
                    imageId: "4",
                    maxWidth: "max(1080px,100%)"
                },
                "2": {
                    itemSuffix: "item3",
                    imageId: "5",
                    maxWidth: "max(1080px,100%)"
                },
                "3": {
                    itemSuffix: "item-kl0vve2v",
                    imageId: "6",
                    maxWidth: "max(1919px,100%)"
                }
            };

            return data[stringId] ?? data["0"];
        }
    

export default RepeaterItem
