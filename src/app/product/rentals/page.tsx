"use client"
import { EVENT_PAGE_URL } from "@/helpers/services/urls";
import { Flex } from "@chakra-ui/react";


export default function Page() {

    return (
        <Flex w={"full"} h={"100vh"} pos={"relative"} >
            <iframe src={EVENT_PAGE_URL + "/dproduct/kiosk?type=rental&frame=true&theme=light"} width="100%" height="100%" ></iframe>
        </Flex>
    )
}