import reporter from 'cucumber-html-reporter';
import * as fs from 'fs';
import * as path from 'path';

export async function generateReport(): Promise<void> {
  setTimeout(() => {
    const jsonFile = path.join(__dirname, '../../reports/cucumber_report.json');
    const htmlFile = path.join(__dirname, '../../reports/cucumber_report.html');

    if (!fs.existsSync(jsonFile)) return;

    try {
      const options = {
        theme: 'bootstrap' as const,
        jsonFile: jsonFile,
        output: htmlFile,
        reportSuiteAsScenarios: true,
        launchReport: false,
        metadata: {
          'Browser': 'Chromium',
          'Platform': process.platform
        }
      };

      reporter.generate(options);
    } catch (error) {
      console.log('Error generating HTML report\n');
    }
  }, 1000);
}

