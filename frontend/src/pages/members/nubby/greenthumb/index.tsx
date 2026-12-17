import Link from "next/link";
import Image from "next/image";
import { Suspense, useState } from "react";
import styles from "@/styles/Home.module.css";

import {
  Box,
  Grid,
  Heading,
  Text
} from "@chakra-ui/react";

//import greenThumbPDF from "../../public/GreenThumb.pdf";
//import resumePDF from "../../public/Resume.pdf";
import Banner from "@/components/Banner";
import PdfViewerClient from "@/components/Viewers/PdfViewerClient";

function GreenThumb() {
  return (
    <div className={styles.body}>
      <Banner pageName="About Jake" />
      <main>
        <h1 className={styles.title}>
          GreenThumb: Sensing Soil Compaction Using Legged Robotic Proprioception
        </h1>
        <PdfViewerClient fileName="thesis-greenthumb.pdf" />
      </main>

      <footer className={styles.footer}>
        )  0 o .
      </footer>
    </div>
  );
}

export default GreenThumb;
