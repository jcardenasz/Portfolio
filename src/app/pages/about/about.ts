import { Component, inject } from '@angular/core';
import { Socials } from "../../components/molecules/socials/socials";
import { I18n } from '../../services/i18n.service';

interface Certification {
  readonly name: string;
  readonly url: string;
  readonly date: string; // ISO year-month
}

@Component({
  selector: 'app-about',
  imports: [Socials],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected i18n = inject(I18n);

  // Credential names are proper names: shown as issued, only the date is localized.
  protected readonly certifications: readonly Certification[] = [
    { name: 'Python for Data Science, IBM', date: '2023-03', url: 'https://www.credly.com/badges/066f7e1d-4f4f-4dfc-80ac-340cd3a8ef1b' },
    { name: 'Data Analysis Using Python, IBM', date: '2023-03', url: 'https://www.credly.com/badges/6e6fe22a-4e50-46c7-8509-bff56b7505ce' },
    { name: 'Data Visualization using Python, IBM', date: '2023-03', url: 'https://www.credly.com/badges/1a4fece1-8087-475b-896b-fbfcbad349fd' },
    { name: 'Introduction to Cybersecurity, Cisco Networking Academy', date: '2024-12', url: 'https://www.credly.com/badges/7d4c52a2-443f-40df-a635-40fb5091e18f' },
    { name: 'Junior Cybersecurity Analyst Career Path, Cisco Networking Academy', date: '2025-01', url: 'https://www.credly.com/badges/aec1d413-f332-41e0-a0d1-aa56d5025af6' },
    { name: 'LFS158: Introduction to Kubernetes, The Linux Foundation', date: '2025-02', url: 'https://www.credly.com/badges/5d8e17e0-090c-4d3b-beb5-fa85a7cb03ca/public_url' },
    { name: 'IA sin límites, AWS entrena', date: '2026-07', url: 'https://awsentrena.ontidwit.com/badge?id=ab1aa382-1b31-49bc-aa68-13aab76272b6' },
    { name: 'AI Fundamentals, TIDWIT', date: '2026-07', url: 'https://awsentrena.ontidwit.com/badge?id=38abed11-2021-4e35-ac90-15db29eb4089' },
  ];
}
