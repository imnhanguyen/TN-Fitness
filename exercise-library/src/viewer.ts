import { ExercisePlayer } from './vendor/player'
import type { Sex, Mistake } from './vendor/player'
export function createViewer(canvas: HTMLCanvasElement, data: string, onFrame: (frame: number) => void) {
  const player = new ExercisePlayer(canvas, {data, accent: '#d5f77d', background: '#101413', onFrame})
  return {
    load: (id:string, body:Sex, shares:number[]) => player.load(id,body,shares),
    setSpeed: (speed:number) => {player.speed=speed},
    setMuscle: (number:number) => player.select(number),
    compare: (mistake:Mistake|null, wrong:boolean) => player.compare(mistake,wrong),
    play: () => player.play(), pause: () => player.pause(), seek: (frame:number) => player.seek(frame),
    dispose: () => player.dispose(),
    frames: () => player.frames
  }
}
