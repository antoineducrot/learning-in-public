// Structured logs: one JSON object per line. The sink is injected so tests can capture lines.
export type LogLine = { level: "info" | "error"; msg: string } & Record<
	string,
	unknown
>;
export type Sink = (line: string) => void;
export type Logger = (line: LogLine) => void;

export const stdoutSink: Sink = (line) => process.stdout.write(line + "\n");

export function makeLogger(
	sink: Sink,
	now: () => Date = () => new Date(),
): Logger {
	return (line) => {
		const { level, msg, ...rest } = line;
		sink(JSON.stringify({ time: now().toISOString(), level, msg, ...rest }));
	};
}
