const publications = [
  {
    year: 2026,
    title: "What we do sample, we must learn to reconstruct: From missing k-space data to meaningful images — Deep learning in MRI reconstruction and beyond",
    authors: "George Yiasemis",
    venue: "PhD Thesis, University of Amsterdam & Netherlands Cancer Institute",
    type: "thesis",
    links: [
      { label: "Thesis defense (NKI)", url: "https://www.nki.nl/news-events/calendar/thesis-defense-george-yiasemis" }
    ]
  },
  {
    year: 2026,
    title: "End-to-End Co-Optimization of Adaptive k-space Sampling and Reconstruction for Dynamic MRI",
    authors: "George Yiasemis, Jan-Jakob Sonke, Jonas Teuwen",
    venue: "Medical Imaging with Deep Learning (MIDL), PMLR 315:1285–1324",
    type: "conference",
    links: [
      { label: "Paper (PMLR)", url: "https://proceedings.mlr.press/v315/yiasemis26a.html" },
      { label: "PDF", url: "https://raw.githubusercontent.com/mlresearch/v315/main/assets/yiasemis26a/yiasemis26a.pdf" },
      { label: "OpenReview", url: "https://openreview.net/forum?id=0yrf87zVf2" }
    ]
  },
  {
    year: 2026,
    title: "Conditional Learned Reconstruction for Medical Imaging",
    authors: "Nikita Moriakov, George Yiasemis, Jan-Jakob Sonke, Jonas Teuwen",
    venue: "Medical Imaging with Deep Learning (MIDL), PMLR 315:754–780",
    type: "conference",
    links: [
      { label: "Paper (PMLR)", url: "https://proceedings.mlr.press/v315/moriakov26a.html" },
      { label: "PDF", url: "https://raw.githubusercontent.com/mlresearch/v315/main/assets/moriakov26a/moriakov26a.pdf" },
      { label: "OpenReview", url: "https://openreview.net/forum?id=qNjleGZJis" },
      { label: "Code", url: "https://github.com/NKI-AI/direct/blob/nuconv/direct/nn/conv/modulated_conv.py" }
    ]
  },
  {
    year: 2026,
    title: "LoGo-MR: Screening Breast MRI for Cancer Risk Prediction by Efficient Omni-Slice Modeling",
    authors: "Xin Wang, Yuan Gao, George Yiasemis, Antonio Portaluri, Zahra Aghdam, Muzhen He, Luyi Han, Yaofei Duan, Xinglong Liang, et al.",
    venue: "arXiv preprint arXiv:2604.11348",
    type: "preprint",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2604.11348" },
      { label: "PDF", url: "https://arxiv.org/pdf/2604.11348" }
    ]
  },
  {
    year: 2026,
    title: "Diagnostic assessment of artificial intelligence reconstruction on accelerated prostate MRI: a retrospective, paired, multi-reader multi-case study",
    authors: "Quintin van Lohuizen, Stefan Johannes Fransen, George Yiasemis, Jasper Jonathan Twilt, Christian Roest, Yuki Arita, Jacob Borstlap, Jurgen J. Fütterer, Maarten De Rooij, Dennis B. Rouw, et al.",
    venue: "European Radiology",
    type: "journal",
    links: [
      { label: "Paper", url: "https://link.springer.com/article/10.1007/s00330-026-12479-7" },
      { label: "DOI", url: "https://doi.org/10.1007/s00330-026-12479-7" }
    ]
  },
  {
    year: 2025,
    title: "TAP-CT: 3D Task-Agnostic Pretraining of Computed Tomography Foundation Models",
    authors: "Tim Veenboer, George Yiasemis, Eric Marcus, Vivien van Veldhuizen, Cees G.M. Snoek, Jonas Teuwen, Kevin B.W. Lipman",
    venue: "Medical Imaging with Deep Learning (MIDL), PMLR 315:726–753",
    type: "conference",
    links: [
      { label: "Paper (PMLR)", url: "https://proceedings.mlr.press/v315/veenboer26a.html" },
      { label: "PDF", url: "https://raw.githubusercontent.com/mlresearch/v315/main/assets/veenboer26a/veenboer26a.pdf" },
      { label: "arXiv", url: "https://arxiv.org/abs/2512.00872" },
      { label: "OpenReview", url: "https://openreview.net/forum?id=LX8J7aHzz1" },
      { label: "Model", url: "https://huggingface.co/fomofo/tap-ct-b-3d" }
    ]
  },
  {
    year: 2025,
    title: "vSHARP: Variable Splitting Half-quadratic ADMM algorithm for reconstruction of inverse-problems",
    authors: "George Yiasemis, Nikita Moriakov, Jan-Jakob Sonke, Jonas Teuwen",
    venue: "Magnetic Resonance Imaging, 115, 110266",
    type: "journal",
    links: [
      { label: "Journal", url: "https://doi.org/10.1016/j.mri.2024.07.003" },
      { label: "arXiv", url: "https://arxiv.org/abs/2309.09954" },
      { label: "Code (DIRECT)", url: "https://github.com/NKI-AI/direct" }
    ]
  },
  {
    year: 2025,
    title: "Joint Supervised and Self-supervised Learning for MRI Reconstruction",
    authors: "George Yiasemis, Nikita Moriakov, Clara I. Sánchez, Jan-Jakob Sonke, Jonas Teuwen",
    venue: "Medical Imaging with Deep Learning (MIDL)",
    type: "conference",
    links: [
      { label: "Paper (ML Anthology)", url: "https://mlanthology.org/midl/2025/yiasemis2025midl-joint/" },
      { label: "OpenReview", url: "https://openreview.net/forum?id=pNXQ0yzn9b" },
      { label: "arXiv", url: "https://arxiv.org/abs/2311.15856" },
      { label: "Code", url: "https://github.com/NKI-AI/direct" }
    ]
  },
  {
    year: 2025,
    title: "UNIFORM: A Unified Deep Learning Framework for Multi-organ and Multi-contrast MRI Reconstruction",
    authors: "George Yiasemis, Jonatan Ferm, Nikita Moriakov, Ritse Mann, Jan-Jakob Sonke, Jonas Teuwen",
    venue: "Medical Imaging with Deep Learning — Short Papers (MIDL)",
    type: "conference",
    links: [
      { label: "OpenReview", url: "https://openreview.net/forum?id=I13Y1nU6gs" },
      { label: "PDF", url: "https://openreview.net/pdf?id=I13Y1nU6gs" }
    ]
  },
  {
    year: 2025,
    title: "The state-of-the-art in cardiac MRI reconstruction: Results of the CMRxRecon challenge in MICCAI 2023",
    authors: "Jun Lyu, Chen Qin, Shuo Wang, Fanwen Wang, Yan Li, Zi Wang, Kunyuan Guo, Cheng Ouyang, Michael Tänzer, Meng Liu, et al.",
    venue: "Medical Image Analysis, 101, 103485",
    type: "journal",
    links: [
      { label: "Journal", url: "https://doi.org/10.1016/j.media.2024.103485" },
      { label: "ScienceDirect", url: "https://www.sciencedirect.com/science/article/pii/S136184152400226X" }
    ]
  },
  {
    year: 2025,
    title: "Towards Modality- and Sampling-Universal Learning Strategies for Accelerating Cardiovascular Imaging: Summary of the CMRxRecon2024 Challenge",
    authors: "Fanwen Wang, Zi Wang, Yan Li, Jun Lyu, Chen Qin, Shuo Wang, Kunyuan Guo, Mengting Sun, Mingkai Huang, Haoyu Zhang, et al.",
    venue: "IEEE Transactions on Medical Imaging",
    type: "journal",
    links: [
      { label: "DOI", url: "https://doi.org/10.1109/TMI.2025.3641610" },
      { label: "arXiv", url: "https://arxiv.org/abs/2503.03971" },
      { label: "Challenge", url: "https://cmrxrecon.github.io/2024/" }
    ]
  },
  {
    year: 2025,
    title: "Deep learning reconstruction for prostate MRI: Impact of field-of-view selection on global and regional image quality",
    authors: "Quintin van Lohuizen, Stefan J. Fransen, George Yiasemis, Christian Roest, Frank F.J. Simonis, Thomas C. Kwee, Derya Yakar, Henkjan Huisman",
    venue: "European Journal of Radiology Artificial Intelligence, 2, 100017",
    type: "journal",
    links: [
      { label: "Journal", url: "https://www.sciencedirect.com/science/article/pii/S3050577125000155" },
      { label: "DOI", url: "https://doi.org/10.1016/j.ejrad.2025.100017" }
    ]
  },
  {
    year: 2025,
    title: "Deep Learning Reconstruction Enables Accelerated Prostate MRI Without Compromising Reader-Assessed Visual Quality",
    authors: "Stefan J. Fransen, Quintin van Lohuizen, George Yiasemis, Jasper J. Twilt, Christian Roest, Yuki Arita, Jaap Borstlap, Jurgen J. Fütterer, Maarten de Rooij, Dennis B. Rouw, et al.",
    venue: "ISMRM Annual Meeting 2025 (abstract)",
    type: "conference",
    links: [
      { label: "ISMRM abstract", url: "https://archive.ismrm.org/2025/2649.html" }
    ]
  },
  {
    year: 2024,
    title: "On retrospective k-space subsampling schemes for deep MRI reconstruction",
    authors: "George Yiasemis, Clara I. Sánchez, Jan-Jakob Sonke, Jonas Teuwen",
    venue: "Magnetic Resonance Imaging, 107, 33–46",
    type: "journal",
    links: [
      { label: "Journal", url: "https://doi.org/10.1016/j.mri.2023.11.004" },
      { label: "ScienceDirect", url: "https://www.sciencedirect.com/science/article/pii/S0730725X23003187" }
    ]
  },
  {
    year: 2024,
    title: "Deep End-to-end Adaptive k-Space Sampling, Reconstruction, and Registration for Dynamic MRI",
    authors: "George Yiasemis, Jan-Jakob Sonke, Jonas Teuwen",
    venue: "arXiv preprint arXiv:2411.18249",
    type: "preprint",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2411.18249" },
      { label: "PDF", url: "https://arxiv.org/pdf/2411.18249" }
    ]
  },
  {
    year: 2024,
    title: "Deep multi-contrast cardiac MRI reconstruction via vSHARP with auxiliary refinement network",
    authors: "George Yiasemis, Nikita Moriakov, Jan-Jakob Sonke, Jonas Teuwen",
    venue: "STACOM 2024 (MICCAI Workshop), LNCS 15448, 183–192",
    type: "conference",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2411.01291" },
      { label: "Springer", url: "https://link.springer.com/chapter/10.1007/978-3-031-87756-8_17" },
      { label: "STACOM", url: "https://stacom.github.io/stacom2024/papers/" }
    ]
  },
  {
    year: 2024,
    title: "2nd & 3rd place, Cardiac MRI Reconstruction Challenge 2024 (MICCAI)",
    authors: "George Yiasemis (team)",
    venue: "MICCAI CMRxRecon Challenge, Marrakesh, Morocco",
    type: "challenge",
    links: [
      { label: "Challenge", url: "https://cmrxrecon.github.io/2024/" },
      { label: "DIRECT", url: "https://github.com/NKI-AI/direct" }
    ]
  },
  {
    year: 2023,
    title: "Deep cardiac MRI reconstruction with ADMM",
    authors: "George Yiasemis, Nikita Moriakov, Jan-Jakob Sonke, Jonas Teuwen",
    venue: "STACOM 2023 (MICCAI Workshop), LNCS, 479–490",
    type: "conference",
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/2310.06628" },
      { label: "Springer", url: "https://doi.org/10.1007/978-3-031-52448-6_45" },
      { label: "STACOM", url: "https://stacom.github.io/stacom2023/" },
      { label: "Docs (DIRECT)", url: "https://docs.aiforoncology.nl/direct/cmrxrecon.html" }
    ]
  },
  {
    year: 2023,
    title: "Runner-up, Cardiac MRI Reconstruction Challenge 2023 (MICCAI)",
    authors: "George Yiasemis (team)",
    venue: "MICCAI CMRxRecon Challenge, Vancouver, Canada",
    type: "challenge",
    links: [
      { label: "Challenge", url: "https://cmrxrecon.github.io/2023/" },
      { label: "DIRECT", url: "https://github.com/NKI-AI/direct" }
    ]
  },
  {
    year: 2022,
    title: "Recurrent variational network: A deep learning inverse problem solver applied to the task of accelerated MRI reconstruction",
    authors: "George Yiasemis, Jan-Jakob Sonke, Clarisa Sánchez, Jonas Teuwen",
    venue: "IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 732–741",
    type: "conference",
    links: [
      { label: "Paper (CVPR)", url: "https://openaccess.thecvf.com/content/CVPR2022/html/Yiasemis_Recurrent_Variational_Network_A_Deep_Learning_Inverse_Problem_Solver_Applied_CVPR_2022_paper.html" },
      { label: "PDF", url: "https://openaccess.thecvf.com/content/CVPR2022/papers/Yiasemis_Recurrent_Variational_Network_A_Deep_Learning_Inverse_Problem_Solver_Applied_CVPR_2022_paper.pdf" },
      { label: "arXiv", url: "https://arxiv.org/abs/2111.09639" },
      { label: "Code (DIRECT)", url: "https://github.com/NKI-AI/direct" }
    ]
  },
  {
    year: 2022,
    title: "DIRECT: Deep Image REConstruction Toolkit",
    authors: "George Yiasemis, Nikita Moriakov, Dimitrios Karkalousos, Matthan Caan, Jonas Teuwen",
    venue: "Journal of Open Source Software, 7(73), 4278",
    type: "software",
    links: [
      { label: "Paper (JOSS)", url: "https://joss.theoj.org/papers/10.21105/joss.04278" },
      { label: "DOI", url: "https://doi.org/10.21105/joss.04278" },
      { label: "GitHub", url: "https://github.com/NKI-AI/direct" },
      { label: "Docs", url: "https://docs.aiforoncology.nl/direct/" }
    ]
  },
  {
    year: 2022,
    title: "Deep MRI reconstruction with radial subsampling",
    authors: "George Yiasemis, Chaoping Zhang, Clara I. Sánchez, Jan-Jakob Sonke, Jonas Teuwen",
    venue: "SPIE Medical Imaging 2022: Physics of Medical Imaging, 12031, 801–810",
    type: "conference",
    links: [
      { label: "SPIE", url: "https://doi.org/10.1117/12.2613039" },
      { label: "Proceedings", url: "https://www.spiedigitallibrary.org/conference-proceedings-of-spie/12031/2613039/Deep-MRI-reconstruction-with-radial-subsampling/10.1117/12.2613039.short" }
    ]
  },
  {
    year: 2022,
    title: "Multi-Coil MRI Reconstruction Challenge — Assessing Brain MRI Reconstruction Models and Their Generalizability to Varying Coil Configurations",
    authors: "Youssef Beauferris, Jonas Teuwen, Dimitrios Karkalousos, Nikita Moriakov, Matthan Caan, George Yiasemis, Lívia Rodrigues, Alexandre Lopes, Helio Pedrini, Letícia Rittner, et al.",
    venue: "Frontiers in Neuroscience, 16, 919186",
    type: "journal",
    links: [
      { label: "Paper", url: "https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2022.919186/full" },
      { label: "DOI", url: "https://doi.org/10.3389/fnins.2022.919186" }
    ]
  },
  {
    year: 2022,
    title: "Winner, Multi-Coil MRI Reconstruction Challenge",
    authors: "George Yiasemis (team)",
    venue: "Calgary-Campinas & FastMRI Challenge, Calgary, Canada",
    type: "challenge",
    links: [
      { label: "DIRECT", url: "https://github.com/NKI-AI/direct" },
      { label: "Challenge paper", url: "https://doi.org/10.3389/fnins.2022.919186" }
    ]
  }
];

function highlightAuthor(authors) {
  return authors.replace(/George Yiasemis/g, '<span class="me">George Yiasemis</span>');
}

function renderPublications(filter = "all") {
  const container = document.getElementById("publications-container");
  if (!container) return;

  const filtered = filter === "all"
    ? publications
    : publications.filter(p => p.type === filter);

  const byYear = {};
  filtered.forEach(pub => {
    if (!byYear[pub.year]) byYear[pub.year] = [];
    byYear[pub.year].push(pub);
  });

  const years = Object.keys(byYear).sort((a, b) => b - a);
  let html = "";

  years.forEach(year => {
    html += `<h2 class="pub-year-heading">${year}</h2><ul class="pub-list">`;
    byYear[year].forEach(pub => {
      const linksHtml = pub.links.map(l =>
        `<a class="pub-link" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`
      ).join("");
      html += `
        <li class="pub-item" data-type="${pub.type}">
          <p class="pub-title">${pub.title}</p>
          <p class="pub-authors">${highlightAuthor(pub.authors)}</p>
          <p class="pub-venue">${pub.venue}</p>
          <div class="pub-links">${linksHtml}</div>
        </li>`;
    });
    html += "</ul>";
  });

  container.innerHTML = html || "<p>No publications found for this filter.</p>";
}

function initPublicationFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderPublications(btn.dataset.filter);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderPublications();
  initPublicationFilters();
});
