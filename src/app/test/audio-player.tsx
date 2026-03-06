"use client";

import { useSignals } from "@preact/signals-react/runtime";
import { useRef } from "react";
import { serviceId } from "@/lib/signals";

import { MediaPlayer } from "https://cdn.dashjs.org/v5.0.0/modern/esm/dash.all.min.js";

const AKAMAI =
  "https://a.files.bbci.co.uk/ms6/live/3441A116-B12E-4D2F-ACA8-C1984642FA4B/audio/simulcast/dash/uk/pc_hd_abr_v2/aks/{SID}.mpd";

export default function AudioPlayer() {
  useSignals();

  const audioPlayerRef = useRef(null);

  const url = AKAMAI.replace("{SID}", serviceId.value);

  const player = MediaPlayer().create();
  // const player = dashjs.MediaPlayer().create();
  player.initialize(audioPlayerRef.current, url, true);

  return (
    <div className="mt-6 flex justify-center items-center">
      <audio ref={player} id="audio-player" controls></audio>
    </div>
  );
}
