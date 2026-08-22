import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Paper,
  Typography,
} from "@mui/material";

interface PortfolioChartItem {
  name: string;
  value: number;
}

interface PortfolioChartProps {
  data: PortfolioChartItem[];
}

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

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={120}
            label
          >
            {data.map((item) => (
              <Cell key={item.name} />
            ))}
          </Pie>

          <Tooltip
            formatter={(value) =>
              `$${Number(value).toLocaleString()}`
            }
          />
        </PieChart>
      </ResponsiveContainer>
    </Paper>
  );
}

export default PortfolioChart;