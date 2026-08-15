import Peer from "simple-peer";

export const createPeer = () => {
  return new Peer({
    initiator: true,
    trickle: false,
  });
};