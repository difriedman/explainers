# Explainers

A collection of diagrams and presentation materials developed by [Dan Friedman](https://www.linkedin.com/in/difriedman/) to help explain **Microsoft Fabric** and **Power BI** concepts. These are designed to support workshops, customer conversations, internal enablement sessions, and self-guided learning.

## What's inside

All diagrams are authored in [Excalidraw](https://excalidraw.com/) and stored as `.excalidraw` JSON files. You can open them directly at [excalidraw.com](https://excalidraw.com/) (File → Open) or with the [Excalidraw VS Code extension](https://marketplace.visualstudio.com/items?itemName=pomdtr.excalidraw-editor).

### Fabric overview

| Preview                                                                                                                                                                                              | Diagram                                                          | Description                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| <a href="diagrams/previews/Fabric%20overview%20explainer.png"><img src="diagrams/previews/Fabric%20overview%20explainer.png" alt="Fabric overview preview" width="160"></a>                           | [Fabric overview](diagrams/Fabric%20overview%20explainer.excalidraw) | High-level view of the Microsoft Fabric platform and its workloads.                  |
| <a href="diagrams/previews/Fabric%20and%20AI%20tools%20explainer.png"><img src="diagrams/previews/Fabric%20and%20AI%20tools%20explainer.png" alt="Fabric and AI tools preview" width="160"></a>     | [Fabric and AI tools](diagrams/Fabric%20and%20AI%20tools.excalidraw) | Map of Fabric workloads and AI tooling across development and analytics scenarios. |

### Governance, security & connectivity

| Preview                                                                                                                                                                                                                          | Diagram                                                                                                  | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| <a href="diagrams/previews/Fabric%20governance%20and%20security%20explainer.png"><img src="diagrams/previews/Fabric%20governance%20and%20security%20explainer.png" alt="Fabric governance and security preview" width="160"></a> | [Fabric governance and security](diagrams/Fabric%20governance%20and%20security%20explainer.excalidraw)   | Workspace roles, OneLake and item-level data security, semantic model permissions, Fabric policies, and Purview governance. |
| <a href="diagrams/previews/Fabric%20networking%20explainer.png"><img src="diagrams/previews/Fabric%20networking%20explainer.png" alt="Microsoft Fabric Networking preview" width="160"></a>                                           | [Microsoft Fabric Networking](diagrams/Fabric%20networking%20explainer.excalidraw)                       | Overview of private connectivity and networking options for Fabric, including inbound and outbound paths.           |
| <a href="diagrams/previews/Fabric%20Dataverse%20Link%20explainer.png"><img src="diagrams/previews/Fabric%20Dataverse%20Link%20explainer.png" alt="Fabric Dataverse Link preview" width="160"></a>                                 | [Fabric Dataverse Link](diagrams/Fabric%20Dataverse%20Link%20Explainer.excalidraw)                       | How Dataverse Link replicates Dataverse tables into Fabric's managed lake as Delta Parquet.                          |

### Engineering & operations

| Preview                                                                                                                                                                                                                                     | Diagram                                                                                                                 | Description                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| <a href="diagrams/previews/Fabric%20dev%20cycle%20explainer.png"><img src="diagrams/previews/Fabric%20dev%20cycle%20explainer.png" alt="Fabric dev cycle preview" width="160"></a>                                                          | [Fabric dev cycle](diagrams/Fabric%20dev%20cycle%20explainer.excalidraw)                                                 | Local and workspace development workflows, Git feature branches, pull requests, and deployment across development, test, and production environments. |
| <a href="diagrams/previews/Fabric%20Spark%20and%20Python%20compute%20explainer.png"><img src="diagrams/previews/Fabric%20Spark%20and%20Python%20compute%20explainer.png" alt="Fabric Spark and Python compute preview" width="160"></a> | [Fabric Spark and Python compute explainer](diagrams/Fabric%20Spark%20and%20Python%20compute%20explainer.excalidraw) | Node sizes, pool types (starter/custom/live), Spark autoscale, Spark pool configuration, pricing and CU consumption, and high concurrency sessions.   |

### Power BI

| Preview                                                                                                                                                                                                                                     | Diagram                                                                                                        | Description                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| <a href="diagrams/previews/Fabric%20and%20Power%20BI%20Licensing%20explainer.png"><img src="diagrams/previews/Fabric%20and%20Power%20BI%20Licensing%20explainer.png" alt="Fabric and Power BI Licensing explainer preview" width="160"></a> | [Fabric and Power BI Licensing](diagrams/Fabric%20and%20Power%20BI%20Licensing%20explainer.excalidraw)         | How Fabric capacity and Power BI licensing options relate across creators and consumers.                 |
| <a href="diagrams/previews/Power%20BI%20dev%20cycle%20explainer.png"><img src="diagrams/previews/Power%20BI%20dev%20cycle%20explainer.png" alt="Power BI dev cycle preview" width="160"></a>                                                | [Power BI dev cycle](diagrams/Power%20BI%20dev%20cycle%20explainer.excalidraw)                                 | Development lifecycle for Power BI semantic models and reports.                                         |

### Cost & capacity

| Preview                                                                                                                                                                                        | Diagram                                                                  | Description                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------- |
| <a href="diagrams/previews/Fabric%20costs%20explainer.png"><img src="diagrams/previews/Fabric%20costs%20explainer.png" alt="Fabric costs explainer preview" width="160"></a>                    | [Fabric costs explainer](diagrams/Fabric%20costs%20explainer.excalidraw) | How Fabric capacity, consumption, and billing fit together. |

> Preview images live in [diagrams/previews/](diagrams/previews/). See that folder's [README](diagrams/previews/README.md) for export conventions.

## How to use

- **View or edit**: Open any `.excalidraw` file in the Excalidraw web app or VS Code extension.
- **Export**: From Excalidraw, export to PNG, SVG, or PDF for use in slide decks, docs, or wikis.
- **Embed**: Excalidraw SVG exports work well in Markdown, Loop, and PowerPoint.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for a history of additions and changes.

## Contributing / feedback

These are living documents — if you spot something inaccurate or have suggestions, feel free to open an issue or PR.

## License

See [LICENSE](LICENSE).
