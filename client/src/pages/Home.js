// client/src/pages/Home.js
import { Box, Heading, Text } from "@chakra-ui/react";

export default function Home() {
  return (
    <Box p={8}>
      <Heading as="h1" size="xl" mb={4}>
        Welcome to Edu Connect Gujarat
      </Heading>
      <Text fontSize="lg">
        Connecting all universities and colleges across Gujarat
      </Text>
    </Box>
  );
}