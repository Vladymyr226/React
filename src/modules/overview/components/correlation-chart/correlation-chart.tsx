import { ReactElement, useEffect, useRef } from 'react';
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement,
  BarController,
  LineController,
} from 'chart.js';
import { Box, CircularProgress } from '@mui/material';
import { Styles } from 'common/types';
import { paper } from 'common/constants/colors';
import { useSelector } from 'react-redux';
import { selectCorrelationStatistics, selectCorrelationStatisticsLoading } from 'modules/overview/store/selectors';

Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  LineElement,
  BarController,
  LineController,
  Title,
  Tooltip,
  Legend
);

const styles: Styles = {
  container: {
    backgroundColor: paper,
    borderRadius: '20px',
    width: '100%',
    padding: 2,
    boxSizing: 'border-box',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: 365,
    position: 'relative',
  },
};

export function CorrelationChart(): ReactElement {
  const chartCanvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart>();

  const loading = useSelector(selectCorrelationStatisticsLoading);
  const data = useSelector(selectCorrelationStatistics);

  useEffect(() => {
    if (loading || !data || !data.ad_fees || !data.clicks || !data.total_revenue) return;

    if (chartRef.current) chartRef.current.destroy();

    const labels = data.ad_fees.map(entry => entry.created_at);
    const revenue = data.total_revenue.map(entry => Number(entry.value));
    const spend = data.ad_fees.map(entry => Number(entry.value));
    const clicks = data.clicks.map(entry => Number(entry.value));

    chartRef.current = new Chart(chartCanvasRef.current, {
      type: 'bar',
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
      data: {
        datasets: [
          {
            label: 'GMV',
            data: revenue,
            borderColor: 'rgb(255, 99, 132)',
            backgroundColor: 'rgba(255, 99, 132, 0.5)',
          },
          {
            label: 'Ad Fees',
            data: spend,
            borderColor: 'rgb(53, 162, 235)',
            backgroundColor: 'rgba(53, 162, 235, 0.5)',
          },
          {
            label: 'Clicks',
            data: clicks,
            borderColor: 'rgb(53, 162, 235)',
            backgroundColor: 'rgba(53, 162, 235, 0.5)',
            type: 'line',
          },
        ],
        labels,
      },
    });

    // eslint-disable-next-line consistent-return
    return () => chartRef.current.destroy();
  }, [loading, data]);

  return (
    <Box sx={styles.container}>{loading ? <CircularProgress color="primary" /> : <canvas ref={chartCanvasRef} />}</Box>
  );
}
