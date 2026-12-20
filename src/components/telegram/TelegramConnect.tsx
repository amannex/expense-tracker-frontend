import { useCallback, useEffect, useState } from 'react';
import {
  Box,
  Button,
  HStack,
  Icon,
  ListItem,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  OrderedList,
  Spinner,
  Text,
  useClipboard,
  useDisclosure,
  useToast,
} from '@chakra-ui/react';
import { CheckCircle2, Send } from 'lucide-react';
import dayjs from 'dayjs';
import { telegramService } from '../../services/api';

const BOT_USERNAME = (import.meta.env.VITE_TELEGRAM_BOT_USERNAME as string | undefined)?.replace(/^@/, '');

interface LinkCode {
  code: string;
  expiresAt: string;
}

/** "Connect Telegram" button and dialog: shows a one-time code the user sends to the expense bot. */
const TelegramConnect = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();
  const [linked, setLinked] = useState<boolean | null>(null);
  const [linkCode, setLinkCode] = useState<LinkCode | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { onCopy, hasCopied, setValue } = useClipboard('');

  const refreshStatus = useCallback(async () => {
    const { data } = await telegramService.status();
    setLinked(data.linked);
    if (data.linked) setLinkCode(null);
    return data.linked;
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    refreshStatus().catch(() => setError('Telegram linking is not available right now. Try again later.'));
  }, [isOpen, refreshStatus]);

  // While a code is showing, check every few seconds whether the bot has linked the chat.
  useEffect(() => {
    if (!isOpen || !linkCode) return;
    const timer = window.setInterval(() => {
      refreshStatus().catch(() => undefined);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isOpen, linkCode, refreshStatus]);

  const createCode = async () => {
    setIsBusy(true);
    setError(null);
    try {
      const { data } = await telegramService.createLinkCode();
      setLinkCode(data);
      setValue(`/start ${data.code}`);
    } catch {
      setError('Could not create a code. Check your connection and try again.');
    } finally {
      setIsBusy(false);
    }
  };

  const disconnect = async () => {
    setIsBusy(true);
    try {
      await telegramService.unlink();
      setLinked(false);
      toast({ title: 'Telegram disconnected', status: 'success', duration: 3000 });
    } catch {
      setError('Could not disconnect. Try again.');
    } finally {
      setIsBusy(false);
    }
  };

  const close = () => {
    setLinkCode(null);
    onClose();
  };

  const deepLink = linkCode && BOT_USERNAME ? `https://t.me/${BOT_USERNAME}?start=${linkCode.code}` : null;

  return (
    <>
      <Button variant="soft" leftIcon={<Icon as={Send} boxSize={4} />} onClick={onOpen}>
        Connect Telegram
      </Button>

      <Modal isOpen={isOpen} onClose={close} isCentered size="md">
        <ModalOverlay />
        <ModalContent mx={4}>
          <ModalHeader>Connect Telegram</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {linked === null && !error && <Spinner size="sm" />}

            {linked === true && (
              <HStack spacing={3} align="flex-start">
                <Icon as={CheckCircle2} color="green.500" boxSize={5} mt={0.5} />
                <Box>
                  <Text fontWeight="semibold">Your Telegram is connected.</Text>
                  <Text color="muted" mt={1}>
                    Send the bot messages like <b>chai 20, auto 150 kal</b> and they appear here as expenses.
                  </Text>
                </Box>
              </HStack>
            )}

            {linked === false && !linkCode && (
              <Text color="muted">
                Log expenses by chatting with our Telegram bot, in English or Hinglish. Create a one-time code to
                link this account to your Telegram.
              </Text>
            )}

            {linked === false && linkCode && (
              <>
                <OrderedList spacing={2} color="muted" mb={4}>
                  {deepLink ? (
                    <ListItem>Tap <b>Open in Telegram</b>, then press <b>Start</b>.</ListItem>
                  ) : (
                    <ListItem>Open the expense bot in Telegram and send the message below.</ListItem>
                  )}
                  <ListItem>This window updates once the bot confirms.</ListItem>
                </OrderedList>
                <Box
                  borderWidth="1px"
                  borderRadius="lg"
                  px={4}
                  py={3}
                  fontFamily="mono"
                  fontSize="xl"
                  letterSpacing="widest"
                  textAlign="center"
                >
                  {linkCode.code}
                </Box>
                <Text fontSize="sm" color="muted" mt={2} textAlign="center">
                  Expires at {dayjs(linkCode.expiresAt).format('h:mm A')}. Waiting for Telegram
                  <Spinner size="xs" ml={2} />
                </Text>
              </>
            )}

            {error && (
              <Text color="red.500" mt={3}>
                {error}
              </Text>
            )}
          </ModalBody>
          <ModalFooter gap={3}>
            {linked === true && (
              <Button variant="ghost" colorScheme="red" onClick={disconnect} isLoading={isBusy}>
                Disconnect
              </Button>
            )}
            {linked === false && !linkCode && (
              <Button colorScheme="brand" onClick={createCode} isLoading={isBusy}>
                Get code
              </Button>
            )}
            {linked === false && linkCode && (
              <>
                <Button variant="ghost" onClick={onCopy}>
                  {hasCopied ? 'Copied' : 'Copy message'}
                </Button>
                {deepLink && (
                  <Button as="a" href={deepLink} target="_blank" rel="noopener noreferrer" colorScheme="brand">
                    Open in Telegram
                  </Button>
                )}
              </>
            )}
            {linked === true && (
              <Button colorScheme="brand" onClick={close}>
                Done
              </Button>
            )}
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};

export default TelegramConnect;
