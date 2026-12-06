import lorrayneStudio from "@/assets/lorrayne-studio.mp4.asset.json";
import paredeStudio from "@/assets/parede-studio.mp4.asset.json";
import paredeLash from "@/assets/parede-lash.mp4.asset.json";
import paredeTurquesa from "@/assets/parede-turquesa.mp4.asset.json";
import clienteSorriso from "@/assets/cliente-sorriso.mp4.asset.json";
import olharPronto from "@/assets/olhar-pronto.mp4.asset.json";
import ringLight from "@/assets/ring-light.mp4.asset.json";
import clienteDeitada from "@/assets/cliente-deitada.mp4.asset.json";
import olharVolume from "@/assets/olhar-volume.jpg.asset.json";
import olharClassico from "@/assets/olhar-classico.jpg.asset.json";
import cliente from "@/assets/cliente.jpg.asset.json";
import modeloAngel from "@/assets/modelo-angel.jpg.asset.json";
import ciliosNatural from "@/assets/cilios-natural.jpg.asset.json";
import sobrancelhaDesign from "@/assets/sobrancelha-design.jpg.asset.json";
import ciliosVolumeLateral from "@/assets/cilios-volume-lateral.jpg.asset.json";
import sobrancelhaHenna from "@/assets/sobrancelha-henna.jpg.asset.json";
import ciliosFox from "@/assets/cilios-fox.jpg.asset.json";
import sobrancelhaCilios from "@/assets/sobrancelha-cilios.jpg.asset.json";
import ciliosLuxo from "@/assets/cilios-luxo.jpg.asset.json";
import ciliosMarrom from "@/assets/cilios-marrom.jpg.asset.json";
import ciliosEgipcio from "@/assets/cilios-egipcio.jpg.asset.json";
import buco from "@/assets/buco.jpg.asset.json";

export const VIDEOS = {
  lorrayne: lorrayneStudio.url,
  parede: paredeStudio.url,
  paredeLash: paredeLash.url,
  paredeTurquesa: paredeTurquesa.url,
  clienteSorriso: clienteSorriso.url,
  olharPronto: olharPronto.url,
  ringLight: ringLight.url,
  clienteDeitada: clienteDeitada.url,
};

export const FOTOS = {
  olharVolume: olharVolume.url,
  olharClassico: olharClassico.url,
  cliente: cliente.url,
  modeloAngel: modeloAngel.url,
  ciliosNatural: ciliosNatural.url,
  sobrancelhaDesign: sobrancelhaDesign.url,
  ciliosVolumeLateral: ciliosVolumeLateral.url,
  sobrancelhaHenna: sobrancelhaHenna.url,
  ciliosFox: ciliosFox.url,
  sobrancelhaCilios: sobrancelhaCilios.url,
  ciliosLuxo: ciliosLuxo.url,
  ciliosMarrom: ciliosMarrom.url,
  ciliosEgipcio: ciliosEgipcio.url,
  buco: buco.url,
};

export const FOTO_SERVICO: Record<string, string> = {
  angel: FOTOS.modeloAngel,
  egipcio: FOTOS.ciliosEgipcio,
  fox: FOTOS.ciliosFox,
  "fox-marrom": FOTOS.ciliosMarrom,
  luxo: FOTOS.ciliosLuxo,
  "luxo-marrom": FOTOS.ciliosVolumeLateral,
  brasileiro: FOTOS.olharVolume,
  "brasileiro-marrom": FOTOS.ciliosNatural,
  design: FOTOS.sobrancelhaDesign,
  henna: FOTOS.sobrancelhaHenna,
  buco: FOTOS.buco,
  curso: FOTOS.sobrancelhaCilios,
};
