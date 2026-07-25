import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

 const sidebars: SidebarsConfig = {
   mySidebar: [
     {
       type: 'category',
       label: 'Introduction',
       items: ['Introduction/page-1', 'Introduction/page-2'],
     },
     {
       type: 'category',
       label: 'Requirements',
       items: ['Requirements/page-1', 'Requirements/page-2'],
     },
     {
       type: 'category',
       label: 'Schematics',
       items: ['Schematics/page1'],
     },
     {
       type: 'category',
       label: 'Features',
       items: ['Features/page1'],
     },
   ],
 };

 export default sidebars;

export default sidebars;
