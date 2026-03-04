import { WASocket } from "@whiskeysockets/baileys";
import { getWbot } from "../libs/wbot";
import GetDefaultWhatsApp from "./GetDefaultWhatsApp";
import Ticket from "../models/Ticket";
import { Store } from "../libs/store";

type Session = WASocket & {
  id?: number;
  store?: Store;
};

const GetTicketWbot = async (ticket: Ticket): Promise<Session> => {
  console.log(">> ticket.whatsappId:", ticket.whatsappId);
  console.log(">> ticket.companyId:", ticket.companyId);
  console.log(">> ticket.userId:", ticket.userId);
  if (!ticket.whatsappId) {
    /*const defaultWhatsapp = await GetDefaultWhatsApp(
      ticket.user.id,
      ticket.userId ?? undefined // para enviar al whatsapp
    );*/
    const defaultWhatsapp = await GetDefaultWhatsApp(
      ticket.companyId,     // ← correcto
      ticket.userId ?? undefined
    );

    await ticket.$set("whatsapp", defaultWhatsapp);
  }

  const wbot = getWbot(ticket.whatsappId);
  return wbot;
};

export default GetTicketWbot;
