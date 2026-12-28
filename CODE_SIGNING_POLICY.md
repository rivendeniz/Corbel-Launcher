# Code signing policy

## Current status

Corbel Launcher 2.8.1 and 2.8.2 are unsigned. The project is preparing an application to SignPath Foundation. No approval or signature from the Foundation is claimed. A checksum cannot authenticate the publisher.

If the project is accepted, releases signed through the program will carry this attribution:

> Free code signing provided by [SignPath.io](https://about.signpath.io/), certificate by [SignPath Foundation](https://signpath.org/).

## Responsibilities

| Role | Responsible maintainer | Responsibility |
| --- | --- | --- |
| Author and committer | [rivendeniz](https://github.com/rivendeniz) | Maintain source code and build scripts. |
| Reviewer | [rivendeniz](https://github.com/rivendeniz) | Review external contributions before merging and inspect changes to dependencies and build steps. |
| Release and signing approver | [rivendeniz](https://github.com/rivendeniz) | Check the source revision, build results and intended files before approving each signing request. |

One maintainer currently holds these roles. The project requires multi-factor authentication for repository and signing access. Never submit private keys, tokens or passwords in issues or pull requests.

## Release process

1. Review the source changes, dependencies and workflow for the release tag. Check that the [Windows build](https://github.com/rivendeniz/Corbel-Launcher/actions) and credential tests pass.
2. Only project-built Corbel Launcher.exe, Corbel Launcher.dll, riven_core.dll and the Windows installer are candidates for signing. Third-party libraries are distributed under their own terms. They must not be submitted for signing under the project identity.
3. The current workflow supports a separately configured code signing certificate. With no credential it labels the build unsigned. Incomplete credentials, failed signing or invalid signatures stop packaging or publication. SignPath approval and integration are still pending.
4. Publish the installer, SHA256SUMS.txt and the matching source tag on [GitHub Releases](https://github.com/rivendeniz/Corbel-Launcher/releases). For a signed file, inspect Properties > Digital Signatures and verify the signer and timestamp before installation.

Report suspicious downloads through [GitHub Issues](https://github.com/rivendeniz/Corbel-Launcher/issues) with the version and SHA-256 digest. Omit personal information and credentials. See the [Privacy policy](PRIVACY.md).
