import {
  Flex,
  Card,
  Stack,
  Field,
  Input,
  Button,
} from "@chakra-ui/react";


type LoginCardProps = {
  login: () => void;
};


export const LoginCard = ({ login }: LoginCardProps) => {
  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
    >
      <Card.Root maxW="sm">
        <Card.Header>
          <Card.Title>Sign up in the EVIL bank</Card.Title>

          <Card.Description>
            Fill in the form below to sell your soul
          </Card.Description>
        </Card.Header>

        <Card.Body>
          <Stack gap="4" w="full">
            <Field.Root>
              <Field.Label>E-mail</Field.Label>
              <Input type="email" />
            </Field.Root>

            <Field.Root>
              <Field.Label>Password</Field.Label>
              <Input type="password" />
            </Field.Root>
          </Stack>
        </Card.Body>

        <Card.Footer justifyContent="flex-end">
          <Button variant="outline">
            Cancel
          </Button>

          <Button onClick={login} variant="solid">
            Login
          </Button>
        </Card.Footer>
      </Card.Root>
    </Flex>
  );
};