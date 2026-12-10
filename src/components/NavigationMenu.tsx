import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import NavLink from './NavLink.tsx'
import NavTrigger from './NavTrigger.tsx'
import MorePagesButton from './MorePagesButton.tsx'
import HiddenList from './HiddenList.tsx'
import ConferenceLabel from './ConferenceLabel.tsx'


// Component

        function NavigationMenu() {
            return (
                <ul
                    className={"U7fR3t"}
                    id={"comp-lsrj5qawitemsContainer"}
                    style={{ textAlign: "center" }}
                >
                    <li
                        id={"comp-lsrj5qaw0"}
                        data-state={"menu selected  link"}
                        className={"CSt_RJ wixui-dropdown-menu__item CUYeWp"}
                        style={{
                            width: "104px",
                            height: "50px",
                            position: "relative",
                            boxSizing: "border-box",
                            overflow: "visible",
                            visibility: "inherit"
                        }}
                    >
                        <NavLink
                            label="HOME"
                            labelId="comp-lsrj5qaw0label"
                        />
                    </li>
                    <li
                        id={"comp-lsrj5qaw1"}
                        data-state={"menu false  header"}
                        className={"CSt_RJ wixui-dropdown-menu__item CUYeWp"}
                        style={{
                            width: "139px",
                            height: "50px",
                            position: "relative",
                            boxSizing: "border-box",
                            overflow: "visible",
                            visibility: "inherit"
                        }}
                    >
                        <NavTrigger
                            label="ABOUT US"
                            labelId="comp-lsrj5qaw1label"
                            role="button"
                        />
                        <MorePagesButton />
                        <HiddenList />
                    </li>
                    <li
                        id={"comp-lsrj5qaw2"}
                        data-state={"menu false  link"}
                        className={"CSt_RJ wixui-dropdown-menu__item CUYeWp"}
                        style={{
                            width: "117px",
                            height: "50px",
                            position: "relative",
                            boxSizing: "border-box",
                            overflow: "visible",
                            visibility: "inherit"
                        }}
                    >
                        <NavLink
                            label="EVENTS"
                            labelId="comp-lsrj5qaw2label"
                        />
                    </li>
                    <HiddenNavItem
                        id="comp-lsrj5qaw3"
                        labelId="comp-lsrj5qaw3label"
                        label="Power Conference 2026"
                        target="_self"
                    />
                    <HiddenNavItem
                        id="comp-lsrj5qaw4"
                        labelId="comp-lsrj5qaw4label"
                        label="GET INVOLVED"
                        target="_self"
                    />
                    <HiddenNavItem
                        id="comp-lsrj5qaw5"
                        labelId="comp-lsrj5qaw5label"
                        label="Contact"
                        target="_self"
                    />
                    <HiddenNavItem
                        id="comp-lsrj5qaw6"
                        labelId="comp-lsrj5qaw6label"
                        label="Give"
                        target="_blank"
                        rel="noreferrer noopener"
                    />
                    <li
                        id={"comp-lsrj5qaw__more__"}
                        data-state={"menu false  header"}
                        className={"NgQZsf CUYeWp"}
                        style={{
                            width: "93px",
                            height: "50px",
                            position: "relative",
                            boxSizing: "border-box",
                            overflow: "visible",
                            visibility: "inherit"
                        }}
                    >
                        <NavTrigger
                            label="More"
                            labelId="comp-lsrj5qaw__more__label"
                        />
                    </li>
                </ul>
            )
        }
    

// Subcomponents

        function HiddenNavItem({
            id,
            labelId,
            label,
            target,
            rel
        }: {
            id: string;
            labelId: string;
            label: string;
            target: "_self" | "_blank";
            rel?: string;
        }) {
            return (
                <li
                    id={id}
                    data-state={"menu false  link"}
                    className={"CSt_RJ wixui-dropdown-menu__item CUYeWp"}
                    style={{
                        height: "0px",
                        overflow: "hidden",
                        position: "absolute",
                        visibility: "hidden"
                    }}
                >
                    <a
                        target={target}
                        {...(rel !== undefined ? { rel } : {})}
                        className={"qMvpu5"}
                    >
                        <div className={"EWeavx"}>
                            <div>
                                <ConferenceLabel id={labelId} label={label} />
                            </div>
                        </div>
                    </a>
                </li>
            )
        }
    

export default NavigationMenu
