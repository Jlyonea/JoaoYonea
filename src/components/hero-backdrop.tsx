import claudeIcon from '@/assets/tools/claude.svg';
import copilotIcon from '@/assets/tools/githubcopilot.svg';
import csharpIcon from '@/assets/tools/csharp.svg';
import dotnetIcon from '@/assets/tools/dotnet.svg';
import javascriptIcon from '@/assets/tools/javascript.svg';
import azureIcon from '@/assets/tools/microsoftazure.svg';
import sqlServerIcon from '@/assets/tools/microsoftsqlserver.svg';
import postgresqlIcon from '@/assets/tools/postgresql.svg';
import reactIcon from '@/assets/tools/react.svg';
import seleniumIcon from '@/assets/tools/selenium.svg';

// Brand icons from Simple Icons (CC0-1.0). Positions are percentages of the hero backdrop; mobile ones only exist for tools shown on small screens.
const tools = [
  { name: 'C#', icon: csharpIcon, x: '44%', y: '20%', accent: true, mobile: { x: '84%', y: '56%' } },
  { name: '.NET', icon: dotnetIcon, x: '57%', y: '13%' },
  { name: 'React', icon: reactIcon, x: '64%', y: '33%', accent: true, mobile: { x: '66%', y: '58%' } },
  { name: 'JavaScript', icon: javascriptIcon, x: '50%', y: '42%' },
  { name: 'SQL Server', icon: sqlServerIcon, x: '47%', y: '63%', mobile: { x: '76%', y: '65%' } },
  { name: 'Azure', icon: azureIcon, x: '96%', y: '24%', accent: true },
  { name: 'Selenium', icon: seleniumIcon, x: '2.5%', y: '46%' },
  { name: 'PostgreSQL', icon: postgresqlIcon, x: '61%', y: '70%' },
  { name: 'GitHub Copilot', icon: copilotIcon, x: '3%', y: '16%', accent: true },
  { name: 'Claude', icon: claudeIcon, x: '95%', y: '66%' },
];

export function HeroBackdrop() {
  return <div className="hero-backdrop" aria-hidden="true">
	<div className="hero-grid" />
	<div className="hero-glow hero-glow-primary" />
	<div className="hero-glow hero-glow-secondary" />
	{tools.map(({ name, icon, x, y, accent, mobile }, index) => <span
	  key={name}
	  className={accent ? 'hero-tool hero-tool-accent' : 'hero-tool'}
      data-mobile={mobile ? '' : undefined}
      style={{ '--x': x, '--y': y, '--mx': mobile?.x, '--my': mobile?.y, '--i': index, '--tool-icon': `url("${icon}")` } as React.CSSProperties}
	><span className="hero-tool-icon" /></span>)}
  </div>;
}
