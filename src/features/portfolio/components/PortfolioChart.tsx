import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Paper,
  Stack,
  Typography,
} from "@mui/material";

interface PortfolioChartItem {
  name: string;
  value: number;
}

interface PortfolioChartProps {
  data: PortfolioChartItem[];
}

const COLORS = [
  "#6366f1",
  "#8b5cf6",
  "#06b6d4",
  "#10b981",
  "#f59e0b",
  "#ef4444",
];

function PortfolioChart({
  data,
}: PortfolioChartProps) {
  if (data.length === 0) {
    return null;
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          mb: 2,
        }}
      >
        Portfolio Allocation
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={75}
            outerRadius={120}
            paddingAngle={2}
            label
          >
            {data.map((item, index) => (
              <Cell
                key={item.name}
                fill={
                  COLORS[
                    index % COLORS.length
                  ]
                }
              />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) =>
              `$${Number(
                value,
              ).toLocaleString()}`
            }
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <Stack
        sx={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 2,
          mt: 1,
        }}
      >
        {data.map((item, index) => (
          <Stack
            key={item.name}
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 0.75,
            }}
          >
            <Stack
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor:
                  COLORS[
                    index % COLORS.length
                  ],
              }}
            />

            <Typography variant="body2">
              {item.name}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Paper>
  );
}

export default PortfolioChart;