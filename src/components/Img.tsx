import React from 'react'
import type { JSX } from 'react/jsx-runtime'


import images_32b545a0_d25a_4588_bc73_52a95c199a41_png from '/images/32b545a0-d25a-4588-bc73-52a95c199a41.png';
import data_asset_fce8c479_9c60_4522_820b_5a0c60901a8a_png from '/data-asset-fce8c479-9c60-4522-820b-5a0c60901a8a.png';
import images_018e9e87_efe2_4608_9aa9_93142627d0b0_jpg from '/images/018e9e87-efe2-4608-9aa9-93142627d0b0.jpg';
import images_d20bf014_fa3c_41ce_bda2_9bdba0c8dfd6_jpg from '/images/d20bf014-fa3c-41ce-bda2-9bdba0c8dfd6.jpg';
import images_89ce488f_41ca_4d9f_9e3f_de3a44dc7945_png from '/images/89ce488f-41ca-4d9f-9e3f-de3a44dc7945.png';
import images_73011b44_d1e8_4ee6_8bc1_c80c87692d78_png from '/images/73011b44-d1e8-4ee6-8bc1-c80c87692d78.png';
import images_4941d13a_8e61_4512_8c25_c0219bfac23d_jpg from '/images/4941d13a-8e61-4512-8c25-c0219bfac23d.jpg';
import images_377f1592_d9e0_4805_b12a_ec3e7e802326_png from '/images/377f1592-d9e0-4805-b12a-ec3e7e802326.png';
import images_ab371d07_07d4_4c74_9789_7d90b0e0ca6c_png from '/images/ab371d07-07d4-4c74-9789-7d90b0e0ca6c.png';
import images_0512f398_8cbe_4e74_a807_015bc2ce6a7e_png from '/images/0512f398-8cbe-4e74-a807-015bc2ce6a7e.png';
import images_5d82a427_13a9_494d_8b9c_c601d3b239a2_png from '/images/5d82a427-13a9-494d-8b9c-c601d3b239a2.png';

export const Img = ({ id }) => {
    switch (String(id)) {    case "0":
        return (
            <img fetchPriority={"high"} sizes={""} id={"img_comp-lsre4r8a"} src={images_32b545a0_d25a_4588_bc73_52a95c199a41_png} alt={"Kings_Dallas_Transparent_White.png"} style={{objectFit:"cover"}} className={"gRkIq0 sFiSiq"} width={"220"} height={"83"}></img>
        );
    case "1":
        return (
            <img src={data_asset_fce8c479_9c60_4522_820b_5a0c60901a8a_png} style={{width:"16px", height:"16px", minWidth:"16px", minHeight:"16px", maxWidth:"16px", maxHeight:"16px"}}></img>
        );
    case "2":
        return (
            <img src={images_018e9e87_efe2_4608_9aa9_93142627d0b0_jpg} alt={""} style={{width:"1920px", height:"1080px", objectFit:"cover", objectPosition:"50% 50%"}} width={"980"} height={"647"} fetchPriority={"high"}></img>
        );
    case "3":
        return (
            <img alt={"drmarocco-scaled.jpg"} style={{width:"220px", height:"369px", objectFit:"cover"}} width={"220"} height={"369"} fetchPriority={"high"} src={images_d20bf014_fa3c_41ce_bda2_9bdba0c8dfd6_jpg}></img>
        );
    case "4":
        return (
            <img alt={"Untitled design.png"} style={{width:"220px", height:"369px", objectFit:"cover"}} width={"220"} height={"369"} fetchPriority={"high"} src={images_89ce488f_41ca_4d9f_9e3f_de3a44dc7945_png}></img>
        );
    case "5":
        return (
            <img alt={"Untitled design (1).png"} style={{width:"220px", height:"369px", objectFit:"cover"}} width={"220"} height={"369"} fetchPriority={"high"} src={images_73011b44_d1e8_4ee6_8bc1_c80c87692d78_png}></img>
        );
    case "6":
        return (
            <img alt={"baptism-e1705859882266.jpeg"} style={{width:"220px", height:"369px", objectFit:"cover"}} width={"220"} height={"369"} fetchPriority={"high"} src={images_4941d13a_8e61_4512_8c25_c0219bfac23d_jpg}></img>
        );
    case "7":
        return (
            <img loading={"lazy"} sizes={""} id={"img_comp-mu6zijv2"} src={images_377f1592_d9e0_4805_b12a_ec3e7e802326_png} alt={"Copy of Power 2026 REGISTRATION.png"} style={{objectFit:"cover"}} className={"gRkIq0 sFiSiq"} width={"884"} height={"500"}></img>
        );
    case "8":
        return (
            <img sizes={""} id={"img_0_comp-mr11sjj0"} src={images_ab371d07_07d4_4c74_9789_7d90b0e0ca6c_png} alt={"Facebook"} style={{objectFit:"cover"}} className={"ZK9snE sFiSiq"} width={"39"} height={"39"}></img>
        );
    case "9":
        return (
            <img sizes={""} id={"img_1_comp-mr11sjj0"} src={images_0512f398_8cbe_4e74_a807_015bc2ce6a7e_png} alt={"Instagram"} style={{objectFit:"cover"}} className={"ZK9snE sFiSiq"} width={"39"} height={"39"}></img>
        );
    case "10":
        return (
            <img sizes={""} id={"img_2_comp-mr11sjj0"} src={images_5d82a427_13a9_494d_8b9c_c601d3b239a2_png} alt={"Youtube"} style={{objectFit:"cover"}} className={"ZK9snE sFiSiq"} width={"39"} height={"39"}></img>
        );
    default:
        return null;
    }
};

export default Img
