import { useLayoutEffect, useRef } from "react";

type Callback = (data: { time: number; delta: number }) => void;

export default function useAnimationFrame(
	cb: Callback,
	targetFps?: number
) 
{
	const cbRef = useRef(cb);
	const frameRef = useRef<number>(null);
	const initRef = useRef(performance.now());
	const lastRef = useRef(performance.now());
	const interval = targetFps ? 1000 / targetFps : 0;

	// Always update to latest callback
	cbRef.current = cb;

	function animate(now: number) 
	{
		// schedule next frame
		frameRef.current = requestAnimationFrame(animate);

		// compute timings
		const elapsed = now - initRef.current;
		const delta = now - lastRef.current;

		// if capped, only run when interval reached
		if (interval === 0 || delta >= interval) 
		{
			cbRef.current({ time: elapsed / 1000, delta: delta / 1000 });
			lastRef.current = now;
		}
	};

	useLayoutEffect(() => 
	{
		// start loop
		frameRef.current = requestAnimationFrame(animate);
		return () => 
		{
			if (frameRef.current !== null) 
			{
				cancelAnimationFrame(frameRef.current);
			}
		};
	}, [interval]);
}