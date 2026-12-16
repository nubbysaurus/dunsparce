/**
 * @file    Banner.tsx
 *
 * Banner component for nubby's website.
 *
 */
import { useState } from 'react';

import Image from 'next/image';
import NextLink from 'next/link';

import ravenPic from "../../public/images/raven_icon.png";

import {
  Box,
  Flex,
  Heading,
  HStack,
  Grid,
  GridItem,
  IconButton,
  Spacer
} from "@chakra-ui/react";

/**
 * BannerProps
 */
type BannerProps = {
  pageName: string;
};

/**
 * Banner
 *
 * Placed at the top of each file in the website, the banner displays
 * the site's icon next to a descriptive title.
 *
 * TODO:  Add a dividing line.
 * TODO:  Add a menu dropdown.
 */
function Banner({
  pageName
}: BannerProps) {
  return (
    <header>
      <Flex
        alignItems='center'
        justifyContent='center'
        minWidth='max-content'
        fontFamily="inherit"
        p='5'
      >
        <Grid
          templateAreas={`"icon title"`}
          gridTemplateColumns={'50px'}
          fontFamily="inherit"
        >
          <GridItem area={'icon'}>
            <NextLink passHref href={'/'}>
              <Image
                alt="Welcome!"
                src={ravenPic}
                height={50}
                width={50}
              />
            </NextLink>
          </GridItem>
          <GridItem area={"title"} paddingLeft="4" fontStyle="inherit">
            <Heading
              alt="{pageName}"
              cursor="pointer"
              size="2xl"
              fontFamily="inherit"
            >
              Sagebrush &ndash; {pageName}
            </Heading>
          </GridItem>
        </Grid>
        <Spacer />
      </Flex>
    </header>
  );
}

export default Banner;
