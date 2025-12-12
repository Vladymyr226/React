import { Box, CircularProgress } from '@mui/material';
import { Chart, Title, Tooltip, Legend, DoughnutController, ArcElement } from 'chart.js';
import { ChartType } from 'chart.js/types/index.esm';
import { theme } from 'common/constants/theme';
import { Styles } from 'common/types';
import { DEVICE } from 'modules/overview/constants';
import { selectDevicesStatistics, selectDevicesStatisticsLoading } from 'modules/overview/store/selectors';
import { ReactElement, useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';

Chart.register(DoughnutController, Title, Tooltip, Legend, ArcElement);

const styles: Styles = {
  container: {
    backgroundColor: theme.palette.background.paper,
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

export function DevicesChart(): ReactElement {
  const loading = useSelector(selectDevicesStatisticsLoading);
  const devices = useSelector(selectDevicesStatistics);

  const chartCanvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart>();

  const getChartColours = (device: string) => {
    switch (device) {
      case DEVICE.DESKTOP:
        return theme.palette.primary.main;
      case DEVICE.PHONE:
        return theme.palette.primary.light;
      case DEVICE.TABLET:
        return 'rgba(255, 99, 132, 0.5)';
      default:
        return '#1DA1F2';
    }
  };

  const getRatios = () => {
    let total = 0;
    const ratios: number[] = [];

    Object.keys(devices).forEach(key => {
      total += devices[key];
    });

    Object.values(devices).forEach(val => {
      ratios.push(Number(((val / total) * 100).toFixed(2)));
    });

    return ratios;
  };

  const getChartLabels = (label: string) => {
    if (label === 'PHONE' || label === 'SMARTPHONE') return 'Mobile %';
    const upperCaseLabel = label.toLowerCase().split('');
    upperCaseLabel[0] = upperCaseLabel[0].toUpperCase();
    return `${upperCaseLabel.join('')} %`;
  };

  useEffect(() => {
    if (loading || !devices) return;

    if (chartRef.current) chartRef.current.destroy();

    chartRef.current = new Chart(chartCanvasRef.current, {
      type: 'doughnut' as ChartType,
      data: {
        labels: Object.keys(devices).map(key => getChartLabels(key)),
        datasets: [
          {
            data: getRatios(),
            backgroundColor: Object.keys(devices).map(device => getChartColours(device)),
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
          },
        },
      },
    });

    // eslint-disable-next-line consistent-return
    return () => chartRef.current.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [devices, loading]);

  return (
    <Box sx={styles.container}>{loading ? <CircularProgress color="primary" /> : <canvas ref={chartCanvasRef} />}</Box>
  );
}
